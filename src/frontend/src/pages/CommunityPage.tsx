import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, MapPin, Star, Users } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Arjun Mehta",
    route: "Delhi → Manali",
    rating: 5,
    quote:
      "Met three amazing people through Travel Together for my Manali trip. We split costs, shared stories, and are planning another trip. Best travel decision I ever made.",
    city: "Delhi",
  },
  {
    id: 2,
    name: "Priya Krishnan",
    route: "Bangalore → Goa",
    rating: 5,
    quote:
      "As a solo female traveler, safety was my priority. Found a trustworthy group heading to Goa. The verified profiles gave me confidence. Highly recommend!",
    city: "Bangalore",
  },
  {
    id: 3,
    name: "Rajan Tiwari",
    route: "Mumbai → Pune",
    rating: 4,
    quote:
      "My weekend drives are now a shared adventure. Cut my fuel costs in half and the conversation made the highway fly by. The app is intuitive and the community is wonderful.",
    city: "Mumbai",
  },
  {
    id: 4,
    name: "Neha Bora",
    route: "Guwahati → Shillong",
    rating: 5,
    quote:
      "Explored the Northeast with a co-traveler from Travel Together. She knew hidden spots I'd never have found alone. We're best friends now. Northeast India is a gem.",
    city: "Guwahati",
  },
  {
    id: 5,
    name: "Vikram Nadar",
    route: "Chennai → Pondicherry",
    rating: 4,
    quote:
      "Perfect app for weekend getaways. Found co-travelers who shared my love for coffee and beaches. The rating system ensures quality companions.",
    city: "Chennai",
  },
  {
    id: 6,
    name: "Sana Khan",
    route: "Jaipur → Udaipur",
    rating: 5,
    quote:
      "Rajasthan road trip through Travel Together was unforgettable. My travel companions were photographers too! We created a photo album of the journey together.",
    city: "Jaipur",
  },
];

const TRAVEL_TIPS = [
  {
    id: 1,
    title: "Pack Light, Travel Smart",
    author: "Arjun M.",
    tip: "Use a 40L backpack for trips up to 2 weeks. Roll clothes instead of folding to save space. One pair of versatile shoes handles 80% of travel situations.",
    category: "Packing",
  },
  {
    id: 2,
    title: "The Golden Hour Advantage",
    author: "Priya K.",
    tip: "Start long drives at 5-6am. Roads are empty, fuel stations are open, and you arrive while energy is high. The sunrise on highways is an unexpected bonus.",
    category: "Driving",
  },
  {
    id: 3,
    title: "Digital Safety Kit",
    author: "Neha B.",
    tip: "Google Drive folder with scanned ID, hotel bookings, insurance docs, and emergency contacts. Share access with family before every trip. Free and potentially life-saving.",
    category: "Safety",
  },
  {
    id: 4,
    title: "Highway Dhaba Culture",
    author: "Rajan T.",
    tip: "Truck drivers know the best dhabas. If a dhaba is packed with trucks at 2pm, it's worth stopping. Fresh food, real recipes, and stories you can't get in any restaurant.",
    category: "Food",
  },
  {
    id: 5,
    title: "Offline Maps Are Non-Negotiable",
    author: "Vikram N.",
    tip: "Download Google Maps offline for your entire route before leaving. Mountain areas, forest roads, and Northeast India have spotty connectivity. Offline maps are a lifesaver.",
    category: "Navigation",
  },
  {
    id: 6,
    title: "The Weather App Ritual",
    author: "Sana K.",
    tip: "Check Windy.com (not just weather apps) for mountain and coastal trips. It gives wind, rain, and visibility forecasts that can mean the difference between a dream drive and a nightmare.",
    category: "Planning",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Packing: "oklch(0.55 0.18 200)",
  Driving: "oklch(0.6 0.18 140)",
  Safety: "oklch(0.55 0.2 25)",
  Food: "oklch(0.62 0.18 55)",
  Navigation: "oklch(0.55 0.18 260)",
  Planning: "oklch(0.55 0.18 320)",
};

export function CommunityPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div
        className="relative overflow-hidden"
        style={{ background: "oklch(0.38 0.16 280)" }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 40% 60%, oklch(0.6 0.2 320) 0%, transparent 50%), radial-gradient(circle at 80% 20%, oklch(0.5 0.18 220) 0%, transparent 50%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 py-20 text-white">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-white/20 text-white border-white/30">
              🌍 10,000+ Travelers & Growing
            </Badge>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              The Travel Together
              <br />
              Community
            </h1>
            <p className="text-white/80 text-lg max-w-xl">
              Real stories from real travelers. Tips that come from the road,
              not the guidebook. A community built on trust, adventure, and
              shared journeys.
            </p>
            <div className="flex gap-3 mt-6">
              <Button
                onClick={() => navigate("/trips")}
                className="bg-white text-foreground hover:bg-white/90"
                data-ocid="community.findrides.button"
              >
                Find Rides
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/post-trip")}
                className="border-white/40 text-white hover:bg-white/10"
                data-ocid="community.posttrip.button"
              >
                Post a Trip
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        {/* Testimonials */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Users
              className="w-5 h-5"
              style={{ color: "oklch(0.38 0.16 280)" }}
            />
            <h2 className="font-display text-2xl font-semibold">
              Traveler Stories
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                data-ocid={`community.testimonial.item.${i + 1}`}
              >
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex gap-0.5 mb-3">
                      {Array.from({ length: t.rating }, (_, j) => (
                        <Star
                          key={`${t.id}-star-${j}`}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mb-4 italic">
                      "{t.quote}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                        style={{
                          background: `oklch(${0.45 + (i % 4) * 0.06} 0.16 ${280 + (i % 6) * 25})`,
                        }}
                      >
                        {t.name[0]}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{t.name}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {t.route}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Travel Tips */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            <h2 className="font-display text-2xl font-semibold">
              Community Travel Tips
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TRAVEL_TIPS.map((tip, i) => (
              <motion.div
                key={tip.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                data-ocid={`community.tip.item.${i + 1}`}
              >
                <Card className="group hover:shadow-md transition-shadow overflow-hidden">
                  <div
                    className="h-1"
                    style={{
                      background:
                        CATEGORY_COLORS[tip.category] ?? "oklch(0.55 0.15 280)",
                    }}
                  />
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-display font-semibold text-sm">
                        {tip.title}
                      </h3>
                      <Badge
                        className="text-white text-xs shrink-0"
                        style={{
                          background:
                            CATEGORY_COLORS[tip.category] ??
                            "oklch(0.55 0.15 280)",
                        }}
                      >
                        {tip.category}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">
                      {tip.tip}
                    </p>
                    <p className="text-xs font-medium">— {tip.author}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden text-white text-center p-12"
          style={{ background: "oklch(0.38 0.16 280)" }}
        >
          <h2 className="font-display text-3xl font-bold mb-3">
            Ready to Join 10,000+ Travelers?
          </h2>
          <p className="text-white/80 mb-6 max-w-md mx-auto">
            Post your trip, find companions, and become part of India's most
            trusted travel community.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button
              onClick={() => navigate("/post-trip")}
              className="bg-white font-semibold hover:bg-white/90"
              style={{ color: "oklch(0.38 0.16 280)" }}
              data-ocid="community.cta.primary_button"
            >
              Post a Trip Now
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/trips")}
              className="border-white/40 text-white hover:bg-white/10"
              data-ocid="community.cta.secondary_button"
            >
              Browse Rides
            </Button>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
