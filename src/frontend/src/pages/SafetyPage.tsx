import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertTriangle,
  Check,
  CheckCircle,
  Copy,
  Eye,
  Heart,
  Phone,
  Share2,
  Shield,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const BEFORE_TRAVEL = [
  "Share your trip itinerary with a trusted family member or friend",
  "Save the driver/co-traveler's name and vehicle number before departure",
  "Charge your phone and carry a power bank",
  "Download offline maps for your route",
  "Inform your hotel/homestay of your expected arrival time",
  "Keep digital copies of all ID documents",
  "Research your route and note fuel stations and hospitals on the way",
];

const DURING_TRIP = [
  "Stay in touch with your emergency contacts throughout the journey",
  "Trust your instincts — if something feels wrong, speak up or exit safely",
  "Avoid sharing your accommodation address with new acquaintances",
  "Keep valuables out of sight and close to your body",
  "Prefer well-lit public areas for stops and breaks",
  "Use Travel Together's trip-sharing feature so others can track your route",
];

const EMERGENCY_CONTACTS = [
  {
    name: "National Emergency",
    number: "112",
    desc: "Police, Fire, Medical — all emergencies",
    color: "oklch(0.55 0.2 25)",
  },
  {
    name: "Women's Helpline",
    number: "181",
    desc: "24/7 support for women in distress",
    color: "oklch(0.55 0.18 340)",
  },
  {
    name: "Tourist Helpline",
    number: "1363",
    desc: "Assistance for travellers across India",
    color: "oklch(0.5 0.16 210)",
  },
  {
    name: "Road Accident",
    number: "1073",
    desc: "National highway accident helpline",
    color: "oklch(0.55 0.18 50)",
  },
  {
    name: "Cyber Crime",
    number: "1930",
    desc: "Report online fraud and cyber crimes",
    color: "oklch(0.5 0.2 270)",
  },
];

export function SafetyPage() {
  const [copied, setCopied] = useState(false);
  const [pledged, setPledged] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/safety`);
    setCopied(true);
    toast.success("Safety page link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div
        className="relative overflow-hidden"
        style={{ background: "oklch(0.35 0.12 260)" }}
      >
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 40%, oklch(0.55 0.15 200) 0%, transparent 55%), radial-gradient(circle at 20% 70%, oklch(0.45 0.18 300) 0%, transparent 50%)",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-4 py-20 text-white">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <Badge className="bg-white/20 text-white border-white/30">
                Safety First
              </Badge>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Travel Smart,
              <br />
              Travel Safe
            </h1>
            <p className="text-white/80 text-lg max-w-xl">
              Your safety is the most important part of every journey. Follow
              these guidelines and share them with fellow travelers.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-10">
        {/* Before Travel */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <h2 className="font-display text-2xl font-semibold">
              Before You Travel
            </h2>
          </div>
          <Card>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {BEFORE_TRAVEL.map((tip, i) => (
                  <motion.li
                    key={tip}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3 text-sm"
                    data-ocid={`safety.before.item.${i + 1}`}
                  >
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white text-xs font-bold"
                      style={{ background: "oklch(0.55 0.18 140)" }}
                    >
                      {i + 1}
                    </div>
                    <span>{tip}</span>
                  </motion.li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.section>

        {/* During Trip */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-5 h-5 text-blue-600" />
            <h2 className="font-display text-2xl font-semibold">
              During Your Trip
            </h2>
          </div>
          <Card>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {DURING_TRIP.map((tip, i) => (
                  <li
                    key={tip}
                    className="flex items-start gap-3 text-sm"
                    data-ocid={`safety.during.item.${i + 1}`}
                  >
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.section>

        {/* Emergency Contacts */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Phone className="w-5 h-5 text-red-500" />
            <h2 className="font-display text-2xl font-semibold">
              Emergency Contacts
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EMERGENCY_CONTACTS.map((c, i) => (
              <motion.div
                key={c.number}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                data-ocid={`safety.contact.item.${i + 1}`}
              >
                <Card className="overflow-hidden hover:shadow-md transition-shadow">
                  <div className="h-1.5" style={{ background: c.color }} />
                  <CardContent className="p-4">
                    <p className="font-display font-semibold text-sm mb-1">
                      {c.name}
                    </p>
                    <a
                      href={`tel:${c.number}`}
                      className="text-2xl font-bold block mb-1"
                      style={{ color: c.color }}
                    >
                      {c.number}
                    </a>
                    <p className="text-xs text-muted-foreground">{c.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Share Your Trip Card */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="overflow-hidden">
            <div
              className="h-1"
              style={{
                background:
                  "linear-gradient(to right, oklch(0.35 0.12 260), oklch(0.55 0.18 200))",
              }}
            />
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display">
                <Share2 className="w-5 h-5" /> Share Your Trip Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Before every journey, share your trip details with someone you
                trust. It takes 30 seconds and could save your life.
              </p>
              <Button
                variant="outline"
                className="flex items-center gap-2"
                onClick={handleCopyLink}
                data-ocid="safety.copy.button"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                {copied ? "Copied!" : "Copy Safety Page Link"}
              </Button>
            </CardContent>
          </Card>
        </motion.section>

        {/* Safety Pledge */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="text-center overflow-hidden">
            <div
              className="h-1"
              style={{ background: "oklch(0.55 0.2 340)" }}
            />
            <CardContent className="py-10 px-6">
              <Heart className="w-10 h-10 mx-auto mb-4 text-rose-500" />
              <h2 className="font-display text-2xl font-bold mb-3">
                Take the Safety Pledge
              </h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto text-sm">
                I pledge to travel responsibly, share my itinerary, and look out
                for my fellow travelers. Safety is a shared responsibility.
              </p>
              {pledged ? (
                <div
                  className="flex items-center justify-center gap-2 text-green-600 font-medium"
                  data-ocid="safety.pledge.success_state"
                >
                  <CheckCircle className="w-5 h-5" /> Pledge taken! Travel safe.
                </div>
              ) : (
                <Button
                  size="lg"
                  onClick={() => {
                    setPledged(true);
                    toast.success("Thank you for taking the safety pledge!");
                  }}
                  data-ocid="safety.pledge.button"
                  style={{ background: "oklch(0.55 0.2 340)" }}
                  className="text-white hover:opacity-90"
                >
                  I Take This Pledge
                </Button>
              )}
            </CardContent>
          </Card>
        </motion.section>
      </div>
    </div>
  );
}
