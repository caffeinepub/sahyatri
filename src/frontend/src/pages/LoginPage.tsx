import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Eye, EyeOff, MapPin, Shield, Star, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export function LoginPage() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const navigate = useNavigate();
  const [tab, setTab] = useState<"signin" | "signup">("signin");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Sign in fields (decorative)
  const [siUsername, setSiUsername] = useState("");
  const [siPassword, setSiPassword] = useState("");

  // Sign up fields (decorative)
  const [suName, setSuName] = useState("");
  const [suUsername, setSuUsername] = useState("");
  const [suPhone, setSuPhone] = useState("");
  const [suPassword, setSuPassword] = useState("");
  const [suConfirm, setSuConfirm] = useState("");

  useEffect(() => {
    if (identity) navigate("/dashboard");
  }, [identity, navigate]);

  const isLoading = loginStatus === "logging-in";

  return (
    <div className="min-h-screen flex" data-ocid="login.page">
      {/* Left Panel — Desktop Only */}
      <div
        className="hidden lg:flex flex-col justify-between w-1/2 p-12 text-white relative overflow-hidden"
        style={{ background: "oklch(0.38 0.18 45)" }}
      >
        {/* Background orbs */}
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20"
          style={{
            background: "oklch(0.65 0.2 70)",
            transform: "translate(30%, -30%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-15"
          style={{
            background: "oklch(0.55 0.22 30)",
            transform: "translate(-30%, 30%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='1' fill='white' opacity='0.12'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="relative flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          <span className="font-display font-bold text-2xl">
            Travel Together
          </span>
        </motion.div>

        {/* Center content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative space-y-6"
        >
          <h2 className="font-display text-4xl font-bold leading-tight">
            Travel Together,
            <br />
            Travel Safer
          </h2>
          <p className="text-white/75 text-lg">
            Join thousands of travelers sharing rides, costs, and memories
            across every highway in India.
          </p>
          <ul className="space-y-4">
            {[
              {
                icon: <Shield className="w-5 h-5" />,
                text: "Verified profiles and ID-checked travelers",
              },
              {
                icon: <Users className="w-5 h-5" />,
                text: "Find co-travelers on any India route",
              },
              {
                icon: <Star className="w-5 h-5" />,
                text: "Community-rated hosts and drivers",
              },
            ].map((item, i) => (
              <motion.li
                key={item.text}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-3 text-white/90"
              >
                <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <span className="text-sm">{item.text}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="relative bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
        >
          <p className="text-3xl font-display font-bold">10,000+</p>
          <p className="text-white/75 text-sm mt-1">
            travelers have found companions and saved on travel costs with
            Travel Together
          </p>
        </motion.div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: "oklch(0.38 0.18 45)" }}
            >
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <span
              className="font-display font-bold text-xl"
              style={{ color: "oklch(0.38 0.18 45)" }}
            >
              Travel Together
            </span>
          </div>

          <h1 className="font-display text-3xl font-bold mb-1">Welcome back</h1>
          <p className="text-muted-foreground text-sm mb-8">
            Sign in to your account or create a new one
          </p>

          <Tabs
            value={tab}
            onValueChange={(v) => setTab(v as "signin" | "signup")}
          >
            <TabsList className="w-full mb-6">
              <TabsTrigger
                value="signin"
                className="flex-1"
                data-ocid="login.signin.tab"
              >
                Sign In
              </TabsTrigger>
              <TabsTrigger
                value="signup"
                className="flex-1"
                data-ocid="login.signup.tab"
              >
                Create Account
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              {/* Sign In */}
              <TabsContent value="signin" asChild>
                <motion.div
                  key="signin"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="si-username">Username</Label>
                    <Input
                      id="si-username"
                      placeholder="your_username"
                      value={siUsername}
                      onChange={(e) => setSiUsername(e.target.value)}
                      autoComplete="username"
                      data-ocid="login.username.input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="si-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="si-password"
                        type={showPass ? "text" : "password"}
                        placeholder="••••••••"
                        value={siPassword}
                        onChange={(e) => setSiPassword(e.target.value)}
                        autoComplete="current-password"
                        data-ocid="login.password.input"
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        onClick={() => setShowPass(!showPass)}
                      >
                        {showPass ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <Button
                    className="w-full text-white"
                    size="lg"
                    onClick={() => login()}
                    disabled={isLoading}
                    style={{ background: "oklch(0.38 0.18 45)" }}
                    data-ocid="login.primary_button"
                  >
                    {isLoading ? "Signing in..." : "Sign In"}
                  </Button>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex-1 h-px bg-border" />
                    <span>or</span>
                    <div className="flex-1 h-px bg-border" />
                  </div>

                  <Button
                    variant="outline"
                    className="w-full"
                    size="lg"
                    onClick={() => login()}
                    disabled={isLoading}
                    data-ocid="login.identity.button"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Continue with Internet Identity
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    New to Travel Together? Switch to Create Account above.
                  </p>
                </motion.div>
              </TabsContent>

              {/* Sign Up */}
              <TabsContent value="signup" asChild>
                <motion.div
                  key="signup"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="su-name">Full Name</Label>
                    <Input
                      id="su-name"
                      placeholder="Arjun Mehta"
                      value={suName}
                      onChange={(e) => setSuName(e.target.value)}
                      autoComplete="name"
                      data-ocid="signup.name.input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="su-username">Username</Label>
                    <Input
                      id="su-username"
                      placeholder="arjun_travels"
                      value={suUsername}
                      onChange={(e) => setSuUsername(e.target.value)}
                      autoComplete="username"
                      data-ocid="signup.username.input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="su-phone">Phone Number</Label>
                    <Input
                      id="su-phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={suPhone}
                      onChange={(e) => setSuPhone(e.target.value)}
                      autoComplete="tel"
                      data-ocid="signup.phone.input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="su-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="su-password"
                        type={showConfirm ? "text" : "password"}
                        placeholder="Create a strong password"
                        value={suPassword}
                        onChange={(e) => setSuPassword(e.target.value)}
                        autoComplete="new-password"
                        data-ocid="signup.password.input"
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        onClick={() => setShowConfirm(!showConfirm)}
                      >
                        {showConfirm ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="su-confirm">Confirm Password</Label>
                    <Input
                      id="su-confirm"
                      type="password"
                      placeholder="Repeat your password"
                      value={suConfirm}
                      onChange={(e) => setSuConfirm(e.target.value)}
                      autoComplete="new-password"
                      data-ocid="signup.confirm_password.input"
                    />
                  </div>

                  <Button
                    className="w-full text-white"
                    size="lg"
                    onClick={() => login()}
                    disabled={isLoading}
                    style={{ background: "oklch(0.38 0.18 45)" }}
                    data-ocid="signup.submit_button"
                  >
                    {isLoading ? "Creating account..." : "Create Account"}
                  </Button>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex-1 h-px bg-border" />
                    <span>or</span>
                    <div className="flex-1 h-px bg-border" />
                  </div>

                  <Button
                    variant="outline"
                    className="w-full"
                    size="lg"
                    onClick={() => login()}
                    disabled={isLoading}
                    data-ocid="signup.identity.button"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Continue with Internet Identity
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    By creating an account, you agree to our Terms of Service.
                  </p>
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
