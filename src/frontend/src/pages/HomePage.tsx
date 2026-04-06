import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  MapPin,
  Share2,
  Shield,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CityCombobox } from "../components/CityCombobox";
import { TripCard } from "../components/TripCard";
import { useActor } from "../hooks/useActor";

const HOW_IT_WORKS = [
  {
    icon: Users,
    title: "Post or Find",
    desc: "Post your trip or find someone heading your way on the same dates.",
  },
  {
    icon: Shield,
    title: "Verified Travelers",
    desc: "Document-verified profiles so you always know who you're traveling with.",
  },
  {
    icon: Star,
    title: "Split & Save",
    desc: "Choose fuel split, fixed contribution, or travel free as company.",
  },
];

const POPULAR_ROUTES = [
  { from: "Delhi", to: "Manali" },
  { from: "Mumbai", to: "Goa" },
  { from: "Bangalore", to: "Hyderabad" },
  { from: "Jaipur", to: "Udaipur" },
  { from: "Chennai", to: "Pondicherry" },
  { from: "Kolkata", to: "Darjeeling" },
  { from: "Pune", to: "Mumbai" },
  { from: "Dehradun", to: "Shimla" },
];

const PLATFORM_STATS = [
  { value: "1,200+", label: "Trips Posted", icon: MapPin },
  { value: "5,000+", label: "Travelers", icon: Users },
  { value: "28", label: "States Covered", icon: TrendingUp },
  { value: "₹800", label: "Avg Savings", icon: Star },
];

const SAFETY_PLEDGES = [
  {
    icon: Shield,
    title: "Verified IDs",
    desc: "All users verify government-issued ID before traveling.",
  },
  {
    icon: Share2,
    title: "Share Your Trip",
    desc: "Send live trip details to loved ones with one tap.",
  },
  {
    icon: Star,
    title: "Ratings & Reviews",
    desc: "Community-driven trust — honest ratings after every ride.",
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const { actor } = useActor();
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");

  const { data: trips } = useQuery({
    queryKey: ["openTrips"],
    queryFn: () => actor!.getOpenTrips(),
    enabled: !!actor,
  });

  function handleSearch() {
    const params = new URLSearchParams();
    if (origin) params.set("from", origin);
    if (destination) params.set("to", destination);
    navigate(`/trips?${params.toString()}`);
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section
        className="bg-gradient-to-br from-primary/10 via-accent/5 to-background py-20 px-4"
        data-ocid="home.section"
      >
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Ride Together, Save Together
          </Badge>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4 leading-tight">
            Find Your <span className="text-primary">Travel Together</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Solo traveler? Connect with fellow travelers heading the same way.
            Split costs, make friends, travel safe.
          </p>
          <Card className="max-w-2xl mx-auto shadow-lg">
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <CityCombobox
                  value={origin}
                  onChange={setOrigin}
                  placeholder="From city"
                  data-ocid="home.origin.select"
                />
                <CityCombobox
                  value={destination}
                  onChange={setDestination}
                  placeholder="To city"
                  data-ocid="home.destination.select"
                />
                <Button
                  onClick={handleSearch}
                  className="w-full"
                  data-ocid="home.search.primary_button"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  Find Rides
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats Banner */}
      <section
        className="py-12 px-4"
        data-ocid="home.stats.section"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.2 0.05 260) 0%, oklch(0.18 0.06 280) 50%, oklch(0.22 0.04 240) 100%)",
        }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {PLATFORM_STATS.map(({ value, label, icon: Icon }, i) => (
              <motion.div
                key={label}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center"
              >
                <Icon className="w-5 h-5 mx-auto mb-2 text-white/60" />
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                  {value}
                </div>
                <div className="text-sm text-white/60">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section
        className="py-16 px-4 bg-card"
        data-ocid="home.howitworks.section"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-10">
            How Travel Together Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-16 px-4" data-ocid="home.routes.section">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold mb-2">
              Popular Routes
            </h2>
            <p className="text-muted-foreground">
              Discover the most traveled routes across India
            </p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {POPULAR_ROUTES.map(({ from, to }, i) => (
              <motion.button
                key={`${from}-${to}`}
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() =>
                  navigate(
                    `/trips?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
                  )
                }
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-sm font-medium text-foreground hover:bg-primary/10 hover:border-primary/60 transition-colors"
                data-ocid={`home.route.button.${i + 1}`}
              >
                <span>{from}</span>
                <ArrowRight className="w-3.5 h-3.5 text-primary" />
                <span>{to}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Trips */}
      <section className="py-16 px-4 bg-card" data-ocid="home.trips.section">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-bold">
              Recent Open Trips
            </h2>
            <Button
              variant="outline"
              onClick={() => navigate("/trips")}
              data-ocid="home.viewall.button"
            >
              View All
            </Button>
          </div>
          {trips && trips.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {trips.slice(0, 6).map((trip, i) => (
                <TripCard key={trip.id.toString()} trip={trip} index={i + 1} />
              ))}
            </div>
          ) : (
            <div
              className="text-center py-12 text-muted-foreground"
              data-ocid="home.trips.empty_state"
            >
              <MapPin className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No open trips yet. Be the first to post one!</p>
              <Button
                className="mt-4"
                onClick={() => navigate("/post-trip")}
                data-ocid="home.postfirst.button"
              >
                Post a Trip
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Safety Pledge */}
      <section
        className="py-16 px-4"
        data-ocid="home.safety.section"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.95 0.04 160) 0%, oklch(0.93 0.05 175) 100%)",
        }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
              style={{
                background: "oklch(0.6 0.15 160 / 0.15)",
                color: "oklch(0.35 0.12 160)",
              }}
            >
              <Shield className="w-4 h-4" /> Our Safety Promise
            </div>
            <h2
              className="font-display text-3xl font-bold mb-2"
              style={{ color: "oklch(0.25 0.05 160)" }}
            >
              Your Safety, Our Priority
            </h2>
            <p
              className="text-sm max-w-md mx-auto"
              style={{ color: "oklch(0.4 0.06 160)" }}
            >
              We&apos;ve built Travel Together with safety at its core — so you
              can travel with confidence.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAFETY_PLEDGES.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl p-6 text-center"
                style={{
                  background: "oklch(1 0 0 / 0.7)",
                  boxShadow: "0 2px 20px oklch(0.5 0.1 160 / 0.1)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: "oklch(0.88 0.1 160)" }}
                >
                  <Icon
                    className="w-6 h-6"
                    style={{ color: "oklch(0.35 0.15 160)" }}
                  />
                </div>
                <h3
                  className="font-semibold text-lg mb-2"
                  style={{ color: "oklch(0.25 0.05 160)" }}
                >
                  {title}
                </h3>
                <p
                  className="text-sm"
                  style={{ color: "oklch(0.45 0.06 160)" }}
                >
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
