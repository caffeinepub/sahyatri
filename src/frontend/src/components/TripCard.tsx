import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Car, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
import type { Trip } from "../backend.d";
import { formatDate, paymentLabel, vehicleLabel } from "../lib/utils";

interface TripCardProps {
  trip: Trip;
  index?: number;
}

export function TripCard({ trip, index = 1 }: TripCardProps) {
  return (
    <Link to={`/trips/${trip.id}`} data-ocid={`trips.item.${index}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer border-border">
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span className="font-semibold text-sm">
                {trip.origin} → {trip.destination}
              </span>
            </div>
            <Badge
              variant={trip.open ? "default" : "secondary"}
              className="text-xs"
            >
              {trip.open ? "Open" : "Closed"}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{formatDate(trip.startDate)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>to {formatDate(trip.endDate)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              <span>{trip.seats.toString()} seats</span>
            </div>
            <div className="flex items-center gap-1">
              <Car className="w-3 h-3" />
              <span>{vehicleLabel(trip.vehicle)}</span>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
            <Badge variant="outline" className="text-xs">
              {paymentLabel(String(trip.payment))}
            </Badge>
            {trip.amount && trip.amount > 0n && (
              <span className="text-sm font-semibold text-primary">
                ₹{trip.amount.toString()}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
