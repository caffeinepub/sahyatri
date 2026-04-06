import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Calendar,
  Car,
  Copy,
  Loader2,
  MapPin,
  Share2,
  Star,
  Users,
  Utensils,
} from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { formatDate, paymentLabel, vehicleLabel } from "../lib/utils";

export function TripDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { actor } = useActor();
  const qc = useQueryClient();
  const [joinMsg, setJoinMsg] = useState("");
  const [shareOpen, setShareOpen] = useState(false);

  const tripId = BigInt(id || "0");

  const { data: trip, isLoading } = useQuery({
    queryKey: ["trip", id],
    queryFn: () => actor!.getTrip(tripId),
    enabled: !!actor && !!id,
  });

  const { data: food } = useQuery({
    queryKey: ["food", trip?.origin, trip?.destination],
    queryFn: () =>
      actor!.getRouteSuggestions(`${trip!.origin}-${trip!.destination}`),
    enabled: !!actor && !!trip,
  });

  const { data: ownerProfile } = useQuery({
    queryKey: ["profile", trip?.owner?.toString()],
    queryFn: () => actor!.getProfile(trip!.owner),
    enabled: !!actor && !!trip,
  });

  const joinMutation = useMutation({
    mutationFn: () => actor!.requestTrip(tripId, joinMsg),
    onSuccess: () => {
      toast.success("Join request sent!");
      qc.invalidateQueries({ queryKey: ["trip", id] });
      setJoinMsg("");
    },
    onError: (e: Error) => toast.error(`Failed: ${e.message}`),
  });

  const shareText = trip
    ? `I am traveling from ${trip.origin} to ${trip.destination} from ${formatDate(trip.startDate)} to ${formatDate(trip.endDate)}${ownerProfile ? ` with ${ownerProfile.name}` : ""}. Vehicle: ${vehicleLabel(trip.vehicle)}. Trip ID: ${trip.id}. Track on Travel Together: ${window.location.href}`
    : "";

  if (isLoading)
    return (
      <div
        className="max-w-3xl mx-auto px-4 py-16 text-center"
        data-ocid="tripdetail.loading_state"
      >
        <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
      </div>
    );

  if (!trip)
    return (
      <div
        className="max-w-3xl mx-auto px-4 py-16 text-center"
        data-ocid="tripdetail.error_state"
      >
        <p>Trip not found.</p>
        <Button onClick={() => navigate("/trips")} className="mt-4">
          Browse Trips
        </Button>
      </div>
    );

  const isOwner =
    identity && trip.owner.toString() === identity.getPrincipal().toString();

  return (
    <div className="max-w-3xl mx-auto px-4 py-8" data-ocid="tripdetail.page">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            {trip.origin} → {trip.destination}
          </h1>
          <Badge className="mt-1" variant={trip.open ? "default" : "secondary"}>
            {trip.open ? "Open" : "Closed"}
          </Badge>
        </div>
        <Dialog open={shareOpen} onOpenChange={setShareOpen}>
          <DialogTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              data-ocid="tripdetail.share.open_modal_button"
            >
              <Share2 className="w-4 h-4 mr-2" /> Share Safety Info
            </Button>
          </DialogTrigger>
          <DialogContent data-ocid="tripdetail.share.dialog">
            <DialogHeader>
              <DialogTitle>Share Safety Info</DialogTitle>
            </DialogHeader>
            <p className="text-sm text-muted-foreground mb-3">
              Share your trip details with someone you trust:
            </p>
            <div className="bg-muted rounded-lg p-3 text-sm mb-3">
              {shareText}
            </div>
            <Button
              onClick={() => {
                navigator.clipboard.writeText(shareText);
                toast.success("Copied!");
              }}
              data-ocid="tripdetail.share.copy_button"
            >
              <Copy className="w-4 h-4 mr-2" /> Copy Text
            </Button>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Trip Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              {formatDate(trip.startDate)} – {formatDate(trip.endDate)}
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              {trip.seats.toString()} seats available
            </div>
            <div className="flex items-center gap-2">
              <Car className="w-4 h-4 text-primary" />
              {vehicleLabel(trip.vehicle)}
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">
                {paymentLabel(String(trip.payment))}
              </Badge>
              {trip.amount && trip.amount > 0n && (
                <span className="font-semibold text-primary">
                  ₹{trip.amount.toString()}
                </span>
              )}
            </div>
            {trip.description && (
              <p className="text-muted-foreground mt-2">{trip.description}</p>
            )}
          </CardContent>
        </Card>

        {ownerProfile && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Trip Host</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <button
                type="button"
                className="flex items-center gap-3 w-full text-left cursor-pointer hover:text-primary transition-colors"
                onClick={() => navigate(`/profile/${trip.owner.toString()}`)}
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                  {ownerProfile.name?.[0] || "U"}
                </div>
                <div>
                  <p className="font-semibold">
                    {ownerProfile.name || "Anonymous"}
                  </p>
                  {ownerProfile.verified && (
                    <Badge className="text-xs bg-green-100 text-green-700">
                      Verified
                    </Badge>
                  )}
                </div>
              </button>
              {ownerProfile.bio && (
                <p className="text-muted-foreground">{ownerProfile.bio}</p>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {food && food.length > 0 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Utensils className="w-4 h-4 text-primary" />
              Food Stops on Route
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {food.map((f) => (
                <div
                  key={f.name}
                  className="shrink-0 w-44 bg-muted rounded-xl p-3"
                >
                  <div className="text-2xl mb-1">{f.icon}</div>
                  <p className="font-semibold text-sm">{f.name}</p>
                  <p className="text-xs text-muted-foreground mb-1">
                    {f.description}
                  </p>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs">{f.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {!isOwner && trip.open && (
        <Card data-ocid="tripdetail.join.card">
          <CardHeader>
            <CardTitle className="text-base">Request to Join</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {!identity ? (
              <>
                <p className="text-sm text-muted-foreground">
                  Sign in to request to join this trip.
                </p>
                <Button
                  onClick={() => navigate("/login")}
                  data-ocid="tripdetail.join.login_button"
                >
                  Sign In
                </Button>
              </>
            ) : (
              <>
                <Textarea
                  value={joinMsg}
                  onChange={(e) => setJoinMsg(e.target.value)}
                  placeholder="Introduce yourself and why you'd like to join..."
                  rows={3}
                  data-ocid="tripdetail.join.textarea"
                />
                <Button
                  onClick={() => joinMutation.mutate()}
                  disabled={joinMutation.isPending}
                  data-ocid="tripdetail.join.submit_button"
                >
                  {joinMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Join Request"
                  )}
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
