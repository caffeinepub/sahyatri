import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle, Loader2, Shield, Upload } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { TripCard } from "../components/TripCard";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { formatDate } from "../lib/utils";

export function DashboardPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { actor } = useActor();
  const qc = useQueryClient();
  const principal = identity?.getPrincipal();

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [phone, setPhone] = useState("");
  const [upiId, setUpiId] = useState("");
  const [profileInitialized, setProfileInitialized] = useState(false);

  const { data: profile } = useQuery({
    queryKey: ["myProfile", principal?.toString()],
    queryFn: async () => {
      const p = await actor!.getProfile(principal!);
      if (!profileInitialized) {
        setName(p.name || "");
        setBio(p.bio || "");
        setPhone(p.phone || "");
        setUpiId(p.upiId || "");
        setProfileInitialized(true);
      }
      return p;
    },
    enabled: !!actor && !!principal,
  });

  const { data: myTrips } = useQuery({
    queryKey: ["myTrips", principal?.toString()],
    queryFn: () => actor!.getUserTrips(principal!),
    enabled: !!actor && !!principal,
  });

  const { data: myRequests } = useQuery({
    queryKey: ["myRequests", principal?.toString()],
    queryFn: () => actor!.getUserTripRequests(principal!),
    enabled: !!actor && !!principal,
  });

  const { data: isApproved } = useQuery({
    queryKey: ["isApproved"],
    queryFn: () => actor!.isCallerApproved(),
    enabled: !!actor && !!identity,
  });

  const updateProfile = useMutation({
    mutationFn: () => actor!.updateProfile(name, bio, phone, upiId, null),
    onSuccess: () => {
      toast.success("Profile updated!");
      qc.invalidateQueries({ queryKey: ["myProfile"] });
    },
    onError: (e: Error) => toast.error(`Failed: ${e.message}`),
  });

  const requestVerification = useMutation({
    mutationFn: () => actor!.requestApproval(),
    onSuccess: () => {
      toast.success("Verification request submitted!");
      qc.invalidateQueries({ queryKey: ["isApproved"] });
    },
    onError: (e: Error) => toast.error(`Failed: ${e.message}`),
  });

  const handleDocUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !actor) return;
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes);
      await actor.addProfilePhoto(blob);
      toast.success("Document uploaded!");
      qc.invalidateQueries({ queryKey: ["myProfile"] });
    } catch (_err) {
      toast.error("Upload failed");
    }
  };

  if (!identity)
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <p className="mb-4 text-muted-foreground">
          Please sign in to access your dashboard.
        </p>
        <Button
          onClick={() => navigate("/login")}
          data-ocid="dashboard.login.button"
        >
          Sign In
        </Button>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8" data-ocid="dashboard.page">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl font-bold">My Dashboard</h1>
        <Button
          onClick={() => navigate("/post-trip")}
          data-ocid="dashboard.posttrip.primary_button"
        >
          + Post a Trip
        </Button>
      </div>

      <Tabs defaultValue="profile">
        <TabsList className="mb-6" data-ocid="dashboard.tabs">
          <TabsTrigger value="profile" data-ocid="dashboard.profile.tab">
            Profile
          </TabsTrigger>
          <TabsTrigger value="trips" data-ocid="dashboard.trips.tab">
            My Trips
          </TabsTrigger>
          <TabsTrigger value="requests" data-ocid="dashboard.requests.tab">
            Requests
          </TabsTrigger>
          <TabsTrigger value="incoming" data-ocid="dashboard.incoming.tab">
            Incoming
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Profile
                {profile?.verified ? (
                  <Badge className="bg-green-100 text-green-700">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                ) : (
                  <Badge variant="outline">Unverified</Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="mb-1.5 block">Full Name</Label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    data-ocid="dashboard.name.input"
                  />
                </div>
                <div>
                  <Label className="mb-1.5 block">Phone</Label>
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    data-ocid="dashboard.phone.input"
                  />
                </div>
              </div>
              <div>
                <Label className="mb-1.5 block">
                  UPI ID (for receiving payments)
                </Label>
                <Input
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="name@upi"
                  data-ocid="dashboard.upi.input"
                />
              </div>
              <div>
                <Label className="mb-1.5 block">Bio</Label>
                <Textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell other travelers about yourself..."
                  data-ocid="dashboard.bio.textarea"
                />
              </div>
              <Button
                onClick={() => updateProfile.mutate()}
                disabled={updateProfile.isPending}
                data-ocid="dashboard.profile.save_button"
              >
                {updateProfile.isPending ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : null}
                Save Profile
              </Button>

              {/* Document verification */}
              <div className="mt-4 border-t border-border pt-4">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  Document Verification
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Upload your Aadhaar or any govt ID to get verified.
                  Verification is manual and typically done within 24 hours.
                </p>
                <div className="flex gap-3 flex-wrap">
                  <Label className="cursor-pointer">
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      className="hidden"
                      onChange={handleDocUpload}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      data-ocid="dashboard.docupload.upload_button"
                    >
                      <span>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Document
                      </span>
                    </Button>
                  </Label>
                  {!isApproved && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => requestVerification.mutate()}
                      disabled={requestVerification.isPending}
                      data-ocid="dashboard.verify.button"
                    >
                      Request Verification
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trips">
          {myTrips && myTrips.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myTrips.map((t, i) => (
                <TripCard key={t.id.toString()} trip={t} index={i + 1} />
              ))}
            </div>
          ) : (
            <div
              className="text-center py-12 text-muted-foreground"
              data-ocid="dashboard.trips.empty_state"
            >
              <p className="mb-3">You haven't posted any trips yet.</p>
              <Button
                onClick={() => navigate("/post-trip")}
                data-ocid="dashboard.postfirst.button"
              >
                Post Your First Trip
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="requests">
          {myRequests && myRequests.length > 0 ? (
            <div className="space-y-3">
              {myRequests.map((r, i) => (
                <Card
                  key={r.id.toString()}
                  data-ocid={`dashboard.request.item.${i + 1}`}
                >
                  <CardContent className="pt-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">
                        Trip #{r.tripId.toString()}
                      </p>
                      {r.message && (
                        <p className="text-xs text-muted-foreground">
                          {r.message}
                        </p>
                      )}
                    </div>
                    <Badge variant={r.approved ? "default" : "secondary"}>
                      {r.approved ? "Approved" : "Pending"}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p
              className="text-center py-12 text-muted-foreground"
              data-ocid="dashboard.requests.empty_state"
            >
              No join requests sent yet.
            </p>
          )}
        </TabsContent>

        <TabsContent value="incoming">
          <IncomingRequests actor={actor} myTrips={myTrips || []} qc={qc} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function IncomingRequests({
  actor,
  myTrips,
  qc,
}: { actor: any; myTrips: any[]; qc: any }) {
  const { data: allRequests } = useQuery({
    queryKey: ["allTripRequests"],
    queryFn: () => actor!.getAllTripRequests(),
    enabled: !!actor,
  });

  const myTripIds = new Set(myTrips.map((t) => t.id.toString()));
  const incomingRequests = (allRequests || []).filter((r: any) =>
    myTripIds.has(r.tripId.toString()),
  );

  const approve = useMutation({
    mutationFn: (id: bigint) => actor!.approveTripRequest(id),
    onSuccess: () => {
      toast.success("Request approved!");
      qc.invalidateQueries({ queryKey: ["allTripRequests"] });
    },
    onError: (e: Error) => toast.error(`Failed: ${e.message}`),
  });

  const reject = useMutation({
    mutationFn: (id: bigint) => actor!.rejectTripRequest(id),
    onSuccess: () => {
      toast.success("Request rejected.");
      qc.invalidateQueries({ queryKey: ["allTripRequests"] });
    },
    onError: (e: Error) => toast.error(`Failed: ${e.message}`),
  });

  if (!incomingRequests.length)
    return (
      <p
        className="text-center py-12 text-muted-foreground"
        data-ocid="dashboard.incoming.empty_state"
      >
        No incoming requests for your trips.
      </p>
    );

  return (
    <div className="space-y-3">
      {incomingRequests.map((r: any, i: number) => (
        <Card
          key={r.id.toString()}
          data-ocid={`dashboard.incoming.item.${i + 1}`}
        >
          <CardContent className="pt-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium">
                  Trip #{r.tripId.toString()}
                </p>
                {r.message && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {r.message}
                  </p>
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => approve.mutate(r.id)}
                  disabled={r.approved}
                  data-ocid={`dashboard.incoming.approve.button.${i + 1}`}
                >
                  Accept
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => reject.mutate(r.id)}
                  data-ocid={`dashboard.incoming.reject.button.${i + 1}`}
                >
                  Reject
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
