import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  Calendar,
  CreditCard,
  Edit3,
  Loader2,
  MapPin,
  Phone,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const TRAVEL_STYLE_POOL = [
  { label: "Non-smoker 🚭", color: "bg-red-100 text-red-700" },
  { label: "Music Lover 🎵", color: "bg-purple-100 text-purple-700" },
  { label: "Early Bird 🌅", color: "bg-orange-100 text-orange-700" },
  { label: "Adventure Seeker 🏔️", color: "bg-green-100 text-green-700" },
  { label: "Budget Traveler 💰", color: "bg-yellow-100 text-yellow-700" },
  { label: "Night Owl 🦉", color: "bg-indigo-100 text-indigo-700" },
  { label: "Foodie 🍛", color: "bg-pink-100 text-pink-700" },
];

function nameHash(name: string): number {
  let h = 0;
  for (let i = 0; i < name.length; i++)
    h = ((h << 5) - h + name.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function getTravelTags(name: string) {
  const h = nameHash(name);
  const indices: number[] = [];
  for (let i = 0; i < 4; i++) {
    const idx = (h + i * 7) % TRAVEL_STYLE_POOL.length;
    if (!indices.includes(idx)) indices.push(idx);
  }
  return indices.map((i) => TRAVEL_STYLE_POOL[i]);
}

export function ProfilePage() {
  const { id } = useParams();
  const { identity } = useInternetIdentity();
  const { actor } = useActor();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const { data: allUsers } = useQuery({
    queryKey: ["allUsers"],
    queryFn: () => actor!.getAllUsers(),
    enabled: !!actor,
  });

  const userPrincipal = allUsers?.find(
    (u) => u.profile.principal.toString() === id,
  )?.profile.principal;

  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile", id],
    queryFn: () => actor!.getProfile(userPrincipal!),
    enabled: !!actor && !!userPrincipal,
  });

  const { data: trips } = useQuery({
    queryKey: ["userTrips", id],
    queryFn: () => actor!.getUserTrips(userPrincipal!),
    enabled: !!actor && !!userPrincipal,
  });

  const { data: reviews } = useQuery({
    queryKey: ["userReviews", id],
    queryFn: () => actor!.getUserReviews(userPrincipal!),
    enabled: !!actor && !!userPrincipal,
  });

  const { data: avgRating } = useQuery({
    queryKey: ["avgRating", id],
    queryFn: () => actor!.getUserAverageRating(userPrincipal!),
    enabled: !!actor && !!userPrincipal,
  });

  const reviewMutation = useMutation({
    mutationFn: () =>
      actor!.leaveReview(userPrincipal!, BigInt(rating), comment),
    onSuccess: () => {
      toast.success("Review submitted!");
      qc.invalidateQueries({ queryKey: ["userReviews", id] });
      setComment("");
    },
    onError: (e: Error) => toast.error(`Failed: ${e.message}`),
  });

  const isSelf = identity && identity.getPrincipal().toString() === id;

  if (isLoading || !profile)
    return (
      <div
        className="max-w-3xl mx-auto px-4 py-16 text-center"
        data-ocid="profile.loading_state"
      >
        <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
      </div>
    );

  const travelTags = getTravelTags(profile.name || "traveler");
  const tripCount = trips?.length || 0;
  const reviewCount = reviews?.length || 0;

  return (
    <div className="min-h-screen bg-background" data-ocid="profile.page">
      {/* Hero Banner */}
      <div
        className="relative h-44 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.35 0.18 280) 0%, oklch(0.45 0.15 200) 60%, oklch(0.55 0.12 170) 100%)",
        }}
      >
        {/* Grid overlay pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, oklch(1 0 0 / 0.08) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 60%, oklch(0 0 0 / 0.3) 100%)",
          }}
        />
        {isSelf && (
          <Button
            size="sm"
            variant="outline"
            className="absolute top-4 right-4 bg-white/10 border-white/30 text-white hover:bg-white/20"
            onClick={() => navigate("/dashboard")}
            data-ocid="profile.edit.button"
          >
            <Edit3 className="w-3.5 h-3.5 mr-1.5" />
            Edit Profile
          </Button>
        )}
      </div>

      <div className="max-w-3xl mx-auto px-4">
        {/* Avatar + Name */}
        <div className="relative -mt-10 mb-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="w-20 h-20 rounded-full flex items-center justify-center font-bold text-3xl text-white shadow-xl"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.5 0.22 280), oklch(0.6 0.18 200))",
              border: "3px solid var(--background)",
              boxShadow:
                "0 0 0 4px oklch(0.55 0.18 240 / 0.4), 0 8px 24px oklch(0 0 0 / 0.2)",
            }}
          >
            {profile.name?.[0]?.toUpperCase() || "U"}
          </motion.div>

          <motion.div
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mt-3"
          >
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display text-2xl font-bold text-foreground">
                {profile.name || "Unnamed Traveler"}
              </h1>
              {profile.verified && (
                <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 font-medium">
                  <Shield className="w-3 h-3 mr-1" /> Verified
                </Badge>
              )}
            </div>
            {profile.bio && (
              <p className="text-muted-foreground text-sm mt-1 max-w-lg">
                {profile.bio}
              </p>
            )}
            <div className="flex flex-wrap gap-3 mt-2 text-sm text-muted-foreground">
              {profile.phone && (
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" />
                  {profile.phone}
                </span>
              )}
              {profile.upiId && (
                <span className="flex items-center gap-1">
                  <CreditCard className="w-3.5 h-3.5" />
                  {profile.upiId}
                </span>
              )}
            </div>
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-4 gap-3 mb-6"
        >
          {[
            {
              label: "Trips",
              value: tripCount,
              icon: MapPin,
              color: "text-blue-500",
            },
            {
              label: "Rating",
              value:
                avgRating && Number(avgRating) > 0
                  ? Number(avgRating).toFixed(1)
                  : "—",
              icon: Star,
              color: "text-yellow-500",
            },
            {
              label: "Reviews",
              value: reviewCount,
              icon: Users,
              color: "text-purple-500",
            },
            {
              label: "Member Since",
              value: "2024",
              icon: Calendar,
              color: "text-emerald-500",
            },
          ].map(({ label, value, icon: Icon, color }) => (
            <Card
              key={label}
              className="text-center group hover:shadow-md transition-shadow"
            >
              <CardContent className="p-3">
                <Icon className={`w-4 h-4 mx-auto mb-1 ${color}`} />
                <div className="text-xl font-bold text-foreground">{value}</div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Travel Style Tags */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-2">
            Travel Style
          </h2>
          <div className="flex flex-wrap gap-2">
            {travelTags.map((tag) => (
              <span
                key={tag.label}
                className={`px-3 py-1 rounded-full text-sm font-medium ${tag.color}`}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Trips Horizontal Scroll */}
        {trips && trips.length > 0 && (
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mb-6"
          >
            <h2 className="font-semibold text-lg mb-3">Trips Posted</h2>
            <div className="flex gap-3 overflow-x-auto pb-2 snap-x">
              {trips.map((trip, i) => (
                <div
                  key={trip.id.toString()}
                  className="min-w-[220px] snap-start rounded-xl border border-border bg-card p-4 flex-shrink-0 relative overflow-hidden"
                  data-ocid={`profile.trips.item.${i + 1}`}
                >
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl"
                    style={{
                      background:
                        "linear-gradient(to bottom, oklch(0.5 0.22 280), oklch(0.6 0.18 200))",
                    }}
                  />
                  <div className="flex items-center gap-1 font-semibold text-sm mb-1 pl-2">
                    <span className="text-foreground">{trip.origin}</span>
                    <ArrowRight className="w-3 h-3 text-muted-foreground" />
                    <span className="text-foreground">{trip.destination}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground pl-2">
                    <Calendar className="w-3 h-3" />
                    <span>
                      {new Date(
                        Number(trip.startDate) / 1_000_000,
                      ).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground pl-2 mt-0.5">
                    <Users className="w-3 h-3" />
                    <span>{Number(trip.seats)} seats</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Reviews Section */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500" />
                Reviews
                <Badge variant="secondary" className="ml-1">
                  {reviewCount}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {reviews && reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.map((r, i) => (
                    <div
                      key={`review-${r.from.toString()}-${i}`}
                      className="flex gap-3"
                      data-ocid={`profile.review.item.${i + 1}`}
                    >
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                        style={{
                          background: `hsl(${nameHash(r.from.toString()) % 360}, 60%, 50%)`,
                        }}
                      >
                        {r.from.toString().slice(0, 2).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-1 mb-1">
                          {Array.from({ length: 5 }).map((_, j) => (
                            <Star
                              key={`star-${r.from.toString().slice(0, 4)}-${j}`}
                              className={`w-3.5 h-3.5 ${
                                j < Number(r.rating)
                                  ? "text-yellow-500 fill-yellow-500"
                                  : "text-muted-foreground/30"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-foreground">{r.comment}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  className="text-center py-8"
                  data-ocid="profile.reviews.empty_state"
                >
                  <div
                    className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.95 0.02 60), oklch(0.9 0.04 50))",
                    }}
                  >
                    ⭐
                  </div>
                  <p className="font-medium text-foreground">No reviews yet</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Be the first to leave a review!
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Leave Review Form */}
        {!isSelf && identity && (
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mb-10"
          >
            <Card className="overflow-hidden">
              <div
                className="h-1.5"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.5 0.22 280), oklch(0.6 0.18 200))",
                }}
              />
              <CardHeader>
                <CardTitle className="text-base">Leave a Review</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="mb-2 block text-sm">Your Rating</Label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        type="button"
                        key={n}
                        onClick={() => setRating(n)}
                        className="p-1 transition-transform hover:scale-110"
                        data-ocid={`profile.rating.${n}.toggle`}
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            n <= rating
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-muted-foreground/40"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <Label className="mb-2 block text-sm">Your Experience</Label>
                  <Textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your experience traveling with this person..."
                    className="resize-none"
                    rows={3}
                    data-ocid="profile.review.textarea"
                  />
                </div>
                <Button
                  onClick={() => reviewMutation.mutate()}
                  disabled={!comment || reviewMutation.isPending}
                  className="w-full"
                  data-ocid="profile.review.submit_button"
                >
                  {reviewMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Review <Star className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
