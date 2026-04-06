import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useQuery } from "@tanstack/react-query";
import { FilterX, MapPin } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CityCombobox } from "../components/CityCombobox";
import { TripCard } from "../components/TripCard";
import { useActor } from "../hooks/useActor";

export function TripsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [origin, setOrigin] = useState(searchParams.get("from") || "");
  const [destination, setDestination] = useState(searchParams.get("to") || "");
  const [startDate, setStartDate] = useState("");
  const { actor } = useActor();

  const { data: trips, isLoading } = useQuery({
    queryKey: ["openTrips"],
    queryFn: () => actor!.getOpenTrips(),
    enabled: !!actor,
  });

  const filtered = (trips || []).filter((t) => {
    const matchOrigin =
      !origin || t.origin.toLowerCase().includes(origin.toLowerCase());
    const matchDest =
      !destination ||
      t.destination.toLowerCase().includes(destination.toLowerCase());
    const matchDate =
      !startDate ||
      (Number(t.startDate) / 1e6 <= new Date(startDate).getTime() &&
        Number(t.endDate) / 1e6 >= new Date(startDate).getTime());
    return matchOrigin && matchDest && matchDate;
  });

  function clearFilters() {
    setOrigin("");
    setDestination("");
    setStartDate("");
    setSearchParams({});
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8" data-ocid="trips.page">
      <h1 className="font-display text-3xl font-bold mb-6">Find a Ride</h1>

      {/* Filters */}
      <div className="bg-card rounded-xl border border-border p-4 mb-6 grid grid-cols-1 md:grid-cols-4 gap-3">
        <div>
          <Label className="text-xs mb-1 block">From</Label>
          <CityCombobox
            value={origin}
            onChange={setOrigin}
            placeholder="Any city"
            data-ocid="trips.origin.select"
          />
        </div>
        <div>
          <Label className="text-xs mb-1 block">To</Label>
          <CityCombobox
            value={destination}
            onChange={setDestination}
            placeholder="Any city"
            data-ocid="trips.destination.select"
          />
        </div>
        <div>
          <Label className="text-xs mb-1 block">Travel Date</Label>
          <Input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            data-ocid="trips.date.input"
          />
        </div>
        <div className="flex items-end">
          <Button
            variant="outline"
            className="w-full"
            onClick={clearFilters}
            data-ocid="trips.clear.button"
          >
            <FilterX className="w-4 h-4 mr-2" /> Clear
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div
          className="text-center py-16 text-muted-foreground"
          data-ocid="trips.loading_state"
        >
          <MapPin className="w-10 h-10 mx-auto mb-3 animate-pulse text-primary" />
          <p>Loading trips...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="text-center py-16 text-muted-foreground"
          data-ocid="trips.empty_state"
        >
          <MapPin className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="mb-1">No trips found matching your criteria.</p>
          <p className="text-sm">
            Try adjusting your filters or post a trip yourself!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((trip, i) => (
            <TripCard key={trip.id.toString()} trip={trip} index={i + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
