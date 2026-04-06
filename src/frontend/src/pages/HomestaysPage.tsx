import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Car,
  Droplets,
  MapPin,
  Shield,
  Star,
  UtensilsCrossed,
  Wifi,
  Wind,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const HOMESTAYS = [
  {
    id: 1,
    host: "Priya Sharma",
    city: "Manali",
    state: "Himachal Pradesh",
    price: 1200,
    rating: 4.8,
    reviews: 42,
    amenities: ["WiFi", "Meals", "Parking"],
    desc: "Cozy mountain cottage with panoramic Himalayan views and home-cooked Himachali food.",
    available: true,
  },
  {
    id: 2,
    host: "Ramesh Nair",
    city: "Alleppey",
    state: "Kerala",
    price: 1800,
    rating: 4.9,
    reviews: 78,
    amenities: ["WiFi", "AC", "Meals"],
    desc: "Serene backwater homestay on a canal, kayak included. Wake up to sunrise over the waters.",
    available: true,
  },
  {
    id: 3,
    host: "Sunita Devi",
    city: "Jaisalmer",
    state: "Rajasthan",
    price: 950,
    rating: 4.6,
    reviews: 33,
    amenities: ["Meals", "Parking"],
    desc: "Authentic haveli homestay in the Golden City. Desert safari and camel rides arranged.",
    available: true,
  },
  {
    id: 4,
    host: "Tenzing Wangchuk",
    city: "Leh",
    state: "Ladakh",
    price: 1500,
    rating: 4.7,
    reviews: 56,
    amenities: ["WiFi", "Meals", "Hot Water"],
    desc: "Traditional Ladakhi home near the Leh Palace. Owner is a certified mountain guide.",
    available: true,
  },
  {
    id: 5,
    host: "Anita Bose",
    city: "Darjeeling",
    state: "West Bengal",
    price: 1100,
    rating: 4.5,
    reviews: 29,
    amenities: ["WiFi", "Meals"],
    desc: "Tea estate homestay with Tiger Hill sunrise views. Homemade Darjeeling tea every morning.",
    available: true,
  },
  {
    id: 6,
    host: "Suresh Kumar",
    city: "Coorg",
    state: "Karnataka",
    price: 2200,
    rating: 4.9,
    reviews: 91,
    amenities: ["WiFi", "AC", "Meals", "Parking"],
    desc: "Luxury coffee estate bungalow surrounded by mist-covered hills. Farm-to-table meals.",
    available: true,
  },
  {
    id: 7,
    host: "Meera Pillai",
    city: "Munnar",
    state: "Kerala",
    price: 1400,
    rating: 4.7,
    reviews: 47,
    amenities: ["WiFi", "Meals"],
    desc: "Charming tea garden cottage with guided plantation walks and spice garden tours.",
    available: true,
  },
  {
    id: 8,
    host: "Vikram Singh",
    city: "Rishikesh",
    state: "Uttarakhand",
    price: 800,
    rating: 4.4,
    reviews: 62,
    amenities: ["WiFi", "Parking"],
    desc: "Riverside yoga retreat homestay. Perfect base for Gangotri treks and white-water rafting.",
    available: true,
  },
  {
    id: 9,
    host: "Lalngaihawmi",
    city: "Kohima",
    state: "Nagaland",
    price: 900,
    rating: 4.8,
    reviews: 18,
    amenities: ["WiFi", "Meals", "Hot Water"],
    desc: "Warm Naga family home. Traditional food and cultural stories included in every stay.",
    available: true,
  },
  {
    id: 10,
    host: "Aarav Patel",
    city: "Udaipur",
    state: "Rajasthan",
    price: 1600,
    rating: 4.6,
    reviews: 53,
    amenities: ["WiFi", "AC", "Parking"],
    desc: "Heritage mansion homestay overlooking Lake Pichola. Rooftop breakfast with palace views.",
    available: true,
  },
];

const CITIES = [
  "All Cities",
  "Manali",
  "Alleppey",
  "Jaisalmer",
  "Leh",
  "Darjeeling",
  "Coorg",
  "Munnar",
  "Rishikesh",
  "Kohima",
  "Udaipur",
];
const PRICE_FILTERS = [
  "Any Price",
  "Under ₹1000",
  "₹1000–₹1500",
  "₹1500–₹2000",
  "₹2000+",
];

const amenityIcon = (a: string) => {
  if (a === "WiFi") return <Wifi className="w-3 h-3" />;
  if (a === "AC") return <Wind className="w-3 h-3" />;
  if (a === "Meals") return <UtensilsCrossed className="w-3 h-3" />;
  if (a === "Hot Water") return <Droplets className="w-3 h-3" />;
  if (a === "Parking") return <Car className="w-3 h-3" />;
  return <Shield className="w-3 h-3" />;
};

export function HomestaysPage() {
  const [city, setCity] = useState("All Cities");
  const [priceFilter, setPriceFilter] = useState("Any Price");

  const filtered = HOMESTAYS.filter((h) => {
    if (city !== "All Cities" && h.city !== city) return false;
    if (priceFilter === "Under ₹1000" && h.price >= 1000) return false;
    if (priceFilter === "₹1000–₹1500" && (h.price < 1000 || h.price > 1500))
      return false;
    if (priceFilter === "₹1500–₹2000" && (h.price < 1500 || h.price > 2000))
      return false;
    if (priceFilter === "₹2000+" && h.price < 2000) return false;
    return true;
  });

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div
        className="relative overflow-hidden"
        style={{ background: "oklch(0.42 0.16 160)" }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 50%, oklch(0.72 0.14 130) 0%, transparent 60%), radial-gradient(circle at 80% 20%, oklch(0.55 0.18 200) 0%, transparent 50%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 py-20 text-white">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-white/20 text-white border-white/30 backdrop-blur-sm">
              🏠 Trusted Hosts Across India
            </Badge>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Find Homestays for
              <br />
              Your Journey
            </h1>
            <p className="text-white/80 text-lg max-w-xl">
              Stay with local hosts who know the best of their region. Authentic
              experiences, real connections, and a safe roof over your head.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm">
              <span className="flex items-center gap-1 bg-white/15 rounded-full px-3 py-1">
                <Shield className="w-4 h-4" /> Verified Hosts
              </span>
              <span className="flex items-center gap-1 bg-white/15 rounded-full px-3 py-1">
                <Star className="w-4 h-4" /> 4.6+ Avg Rating
              </span>
              <span className="flex items-center gap-1 bg-white/15 rounded-full px-3 py-1">
                <MapPin className="w-4 h-4" /> Pan-India Coverage
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-16 z-30 bg-card border-b border-border shadow-xs">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-3 items-center">
          <Select value={city} onValueChange={setCity}>
            <SelectTrigger className="w-44" data-ocid="homestay.city.select">
              <SelectValue placeholder="Select city" />
            </SelectTrigger>
            <SelectContent>
              {CITIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex flex-wrap gap-2">
            {PRICE_FILTERS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPriceFilter(p)}
                data-ocid="homestay.price.toggle"
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  priceFilter === p
                    ? "text-white"
                    : "bg-muted text-muted-foreground hover:bg-secondary"
                }`}
                style={
                  priceFilter === p
                    ? { background: "oklch(0.42 0.16 160)" }
                    : {}
                }
              >
                {p}
              </button>
            ))}
          </div>
          <span className="ml-auto text-xs text-muted-foreground">
            {filtered.length} homestays found
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        {filtered.length === 0 ? (
          <div
            className="text-center py-20 text-muted-foreground"
            data-ocid="homestay.empty_state"
          >
            <MapPin className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className="text-lg">
              No homestays found for the selected filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((h, i) => (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                data-ocid={`homestay.item.${i + 1}`}
              >
                <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 h-full">
                  {/* Color strip based on index */}
                  <div
                    className="h-2"
                    style={{
                      background: `oklch(${0.5 + (i % 3) * 0.1} 0.16 ${160 + (i % 5) * 30})`,
                    }}
                  />
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3 mb-3">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0"
                        style={{
                          background: `oklch(${0.5 + (i % 3) * 0.1} 0.16 ${160 + (i % 5) * 30})`,
                        }}
                      >
                        {h.host[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm truncate">
                          {h.host}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {h.city}, {h.state}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-bold text-foreground">₹{h.price}</p>
                        <p className="text-xs text-muted-foreground">/night</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {h.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {h.amenities.map((a) => (
                        <Badge
                          key={a}
                          variant="secondary"
                          className="text-xs flex items-center gap-1"
                        >
                          {amenityIcon(a)} {a}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        <span className="text-sm font-medium">{h.rating}</span>
                        <span className="text-xs text-muted-foreground">
                          ({h.reviews})
                        </span>
                      </div>
                      <Button
                        size="sm"
                        data-ocid={`homestay.contact.button.${i + 1}`}
                        style={{ background: "oklch(0.42 0.16 160)" }}
                        className="text-white hover:opacity-90"
                      >
                        Contact Host
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
