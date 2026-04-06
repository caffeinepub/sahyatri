import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle, Loader2, Shield, XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ApprovalStatus } from "../backend.d";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export function AdminPage() {
  const { identity } = useInternetIdentity();
  const { actor } = useActor();
  const qc = useQueryClient();
  const navigate = useNavigate();

  const { data: isAdmin } = useQuery({
    queryKey: ["isAdmin"],
    queryFn: () => actor!.isCallerAdmin(),
    enabled: !!actor && !!identity,
  });

  const { data: approvals, isLoading } = useQuery({
    queryKey: ["approvals"],
    queryFn: () => actor!.listApprovals(),
    enabled: !!actor && isAdmin === true,
  });

  const setApproval = useMutation({
    mutationFn: ({ user, status }: { user: any; status: ApprovalStatus }) =>
      actor!.setApproval(user, status),
    onSuccess: () => {
      toast.success("Status updated!");
      qc.invalidateQueries({ queryKey: ["approvals"] });
    },
    onError: (e: Error) => toast.error(`Failed: ${e.message}`),
  });

  if (!identity)
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <p className="mb-4">Sign in to access admin panel.</p>
        <Button
          onClick={() => navigate("/login")}
          data-ocid="admin.login.button"
        >
          Sign In
        </Button>
      </div>
    );

  if (isAdmin === false)
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground">You don't have admin access.</p>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8" data-ocid="admin.page">
      <div className="flex items-center gap-3 mb-6">
        <Shield className="w-6 h-6 text-primary" />
        <h1 className="font-display text-2xl font-bold">Admin Panel</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Document Verification Requests</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div
              className="text-center py-8"
              data-ocid="admin.approvals.loading_state"
            >
              <Loader2 className="w-6 h-6 animate-spin mx-auto text-primary" />
            </div>
          ) : !approvals || approvals.length === 0 ? (
            <p
              className="text-center py-8 text-muted-foreground"
              data-ocid="admin.approvals.empty_state"
            >
              No pending verification requests.
            </p>
          ) : (
            <div className="space-y-3">
              {approvals.map((a, i) => (
                <div
                  key={a.principal.toString()}
                  className="flex items-center justify-between border-b border-border pb-3 last:border-0"
                  data-ocid={`admin.approval.item.${i + 1}`}
                >
                  <div>
                    <p className="font-mono text-sm">
                      {a.principal.toString().slice(0, 20)}...
                    </p>
                    <Badge
                      variant="outline"
                      className={
                        a.status === ApprovalStatus.approved
                          ? "text-green-700 border-green-300"
                          : a.status === ApprovalStatus.rejected
                            ? "text-red-700 border-red-300"
                            : "text-yellow-700 border-yellow-300"
                      }
                    >
                      {String(a.status)}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() =>
                        setApproval.mutate({
                          user: a.principal,
                          status: ApprovalStatus.approved,
                        })
                      }
                      disabled={a.status === ApprovalStatus.approved}
                      data-ocid={`admin.approve.button.${i + 1}`}
                    >
                      <CheckCircle className="w-4 h-4 mr-1" /> Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setApproval.mutate({
                          user: a.principal,
                          status: ApprovalStatus.rejected,
                        })
                      }
                      disabled={a.status === ApprovalStatus.rejected}
                      data-ocid={`admin.reject.button.${i + 1}`}
                    >
                      <XCircle className="w-4 h-4 mr-1" /> Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
