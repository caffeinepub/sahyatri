import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Star, UtensilsCrossed } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const FOOD_STOPS = [
  {
    id: 1,
    name: "Dhaba Hariyali",
    location: "NH-44, near Ambala",
    region: "North India",
    cuisine: "Punjabi",
    rating: 4.7,
    reviews: 312,
    desc: "Legendary highway dhaba famous for dal makhani and stuffed parathas. A trucker favourite since 1987.",
  },
  {
    id: 2,
    name: "Hotel Madras Udupi",
    location: "NH-48, near Krishnagiri",
    region: "South India",
    cuisine: "South Indian",
    rating: 4.5,
    reviews: 214,
    desc: "Fresh idli-sambar and crispy dosas served at all hours. The coconut chutney is made to order.",
  },
  {
    id: 3,
    name: "Rajwada Dhaba",
    location: "NH-58, near Ajmer",
    region: "Rajasthan",
    cuisine: "Rajasthani",
    rating: 4.8,
    reviews: 178,
    desc: "Daal baati churma and laal maas cooked in clay pots over wood fire. Pure Rajasthani soul food.",
  },
  {
    id: 4,
    name: "Gopal Sweets Corner",
    location: "NH-19, near Varanasi",
    region: "UP & Bihar",
    cuisine: "Chaat & Sweets",
    rating: 4.6,
    reviews: 143,
    desc: "Kachori, jalebi and chaat that people drive 50km out of their way for. The rabri is extraordinary.",
  },
  {
    id: 5,
    name: "Roadside Misal",
    location: "NH-4, near Pune",
    region: "Maharashtra",
    cuisine: "Maharashtrian",
    rating: 4.4,
    reviews: 89,
    desc: "Fiery misal pav with a pressure cooker usal that has been the same recipe for 30 years.",
  },
  {
    id: 6,
    name: "Naga Kitchen",
    location: "NH-29, near Dimapur",
    region: "Northeast",
    cuisine: "Naga",
    rating: 4.9,
    reviews: 56,
    desc: "Smoked pork with bamboo shoot and naga chilli — a true northeast India culinary experience.",
  },
  {
    id: 7,
    name: "Chai Wala Babuji",
    location: "NH-1, near Jalandhar",
    region: "North India",
    cuisine: "Snacks & Chai",
    rating: 4.3,
    reviews: 267,
    desc: "The best cutting chai you'll taste in 500km. Paired with crispy samosas and pakoras.",
  },
  {
    id: 8,
    name: "Coastal Catch",
    location: "NH-66, near Mangalore",
    region: "Coastal Karnataka",
    cuisine: "Coastal Seafood",
    rating: 4.8,
    reviews: 201,
    desc: "Catch of the day in Mangalorean masala. Fish thali with kokum sol kadhi that cools you down instantly.",
  },
  {
    id: 9,
    name: "Tibetan Kitchen",
    location: "NH-3, near Manali",
    region: "Himachal",
    cuisine: "Tibetan",
    rating: 4.6,
    reviews: 112,
    desc: "Steaming momos and thukpa served with a view of the Beas river. Perfect after a high-altitude day.",
  },
  {
    id: 10,
    name: "Ammi's Biryani",
    location: "NH-44, near Hyderabad",
    region: "South India",
    cuisine: "Hyderabadi",
    rating: 4.9,
    reviews: 445,
    desc: "Dum biryani slow-cooked in sealed pots. The saffron aroma hits you from the parking lot.",
  },
];

const CUISINES = [
  "All Cuisines",
  "Punjabi",
  "South Indian",
  "Rajasthani",
  "Chaat & Sweets",
  "Maharashtrian",
  "Naga",
  "Snacks & Chai",
  "Coastal Seafood",
  "Tibetan",
  "Hyderabadi",
];

const CUISINE_COLORS: Record<string, string> = {
  Punjabi: "oklch(0.65 0.18 45)",
  "South Indian": "oklch(0.58 0.16 140)",
  Rajasthani: "oklch(0.62 0.18 55)",
  "Chaat & Sweets": "oklch(0.68 0.16 70)",
  Maharashtrian: "oklch(0.6 0.15 30)",
  Naga: "oklch(0.55 0.2 20)",
  "Snacks & Chai": "oklch(0.72 0.14 80)",
  "Coastal Seafood": "oklch(0.55 0.18 210)",
  Tibetan: "oklch(0.65 0.14 260)",
  Hyderabadi: "oklch(0.55 0.2 35)",
};

export function FoodStopsPage() {
  const [cuisine, setCuisine] = useState("All Cuisines");

  const filtered = FOOD_STOPS.filter((f) => {
    if (cuisine !== "All Cuisines" && f.cuisine !== cuisine) return false;
    return true;
  });

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div
        className="relative overflow-hidden"
        style={{ background: "oklch(0.4 0.18 45)" }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 60%, oklch(0.7 0.18 70) 0%, transparent 50%), radial-gradient(circle at 80% 30%, oklch(0.55 0.2 25) 0%, transparent 50%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='1.5' fill='white' opacity='0.08'/%3E%3C/svg%3E\")",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 py-20 text-white">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-white/20 text-white border-white/30 backdrop-blur-sm">
              🍛 Curated Highway Eats
            </Badge>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Legendary Road-Trip
              <br />
              Food Stops
            </h1>
            <p className="text-white/80 text-lg max-w-xl">
              India's highways are lined with culinary gems. From dhabas with
              50-year recipes to coastal shacks serving the morning catch — here
              are the stops worth taking a detour for.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-16 z-30 bg-card border-b border-border shadow-xs">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-2 items-center">
          <div className="flex flex-wrap gap-2">
            <p className="text-xs font-medium text-muted-foreground self-center mr-1">
              Cuisine:
            </p>
            {CUISINES.slice(0, 6).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCuisine(c)}
                data-ocid="food.cuisine.toggle"
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  cuisine === c
                    ? "text-white"
                    : "bg-muted text-muted-foreground hover:bg-secondary"
                }`}
                style={
                  cuisine === c ? { background: "oklch(0.4 0.18 45)" } : {}
                }
              >
                {c}
              </button>
            ))}
          </div>
          <span className="ml-auto text-xs text-muted-foreground">
            {filtered.length} stops
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        {filtered.length === 0 ? (
          <div
            className="text-center py-20 text-muted-foreground"
            data-ocid="food.empty_state"
          >
            <UtensilsCrossed className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No food stops found for the selected filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((f, i) => (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                data-ocid={`food.item.${i + 1}`}
              >
                <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300">
                  <div className="flex">
                    <div
                      className="w-3 shrink-0"
                      style={{
                        background:
                          CUISINE_COLORS[f.cuisine] ?? "oklch(0.6 0.15 45)",
                      }}
                    />
                    <CardContent className="p-5 flex-1">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h3 className="font-display font-semibold text-base">
                            {f.name}
                          </h3>
                          <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3" /> {f.location}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                          <span className="text-sm font-medium">
                            {f.rating}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            ({f.reviews})
                          </span>
                        </div>
                      </div>
                      <Badge
                        className="mb-3 text-white text-xs"
                        style={{
                          background:
                            CUISINE_COLORS[f.cuisine] ?? "oklch(0.6 0.15 45)",
                        }}
                      >
                        {f.cuisine}
                      </Badge>
                      <p className="text-sm text-muted-foreground">{f.desc}</p>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
