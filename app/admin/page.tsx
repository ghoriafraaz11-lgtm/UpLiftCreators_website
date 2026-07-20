"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/db/supabase";
import { Button } from "@/components/ui/Button";
import { CheckCircle, XCircle, Clock } from "lucide-react";

interface CreatorApplication {
  id: string;
  channel_name: string;
  platform: string;
  niche: string;
  subscriber_follower_count: string;
  email: string;
  content_description: string;
  status: "pending" | "contacted" | "rejected";
  created_at: string;
}

interface BrandApplication {
  id: string;
  company_name: string;
  industry: string;
  email: string;
  campaign_goals: string;
  status: "pending" | "contacted" | "rejected";
  created_at: string;
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"creators" | "brands">("creators");
  const [creatorApplications, setCreatorApplications] = useState<CreatorApplication[]>([]);
  const [brandApplications, setBrandApplications] = useState<BrandApplication[]>([]);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError("");
      loadApplications();
    } else {
      setError("Invalid password");
    }
  };

  const loadApplications = async () => {
    setLoading(true);
    try {
      const { data: creators } = await supabase
        .from("creator_applications")
        .select("*")
        .order("created_at", { ascending: false });
      
      const { data: brands } = await supabase
        .from("brand_applications")
        .select("*")
        .order("created_at", { ascending: false });

      setCreatorApplications(creators || []);
      setBrandApplications(brands || []);
    } catch (error) {
      console.error("Error loading applications:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (
    type: "creator" | "brand",
    id: string,
    status: "pending" | "contacted" | "rejected"
  ) => {
    const table = type === "creator" ? "creator_applications" : "brand_applications";
    
    try {
      const { error } = await supabase
        .from(table)
        .update({ status })
        .eq("id", id);

      if (error) throw error;
      
      await loadApplications();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "contacted":
        return <CheckCircle size={16} className="text-green-400" />;
      case "rejected":
        return <XCircle size={16} className="text-red-400" />;
      default:
        return <Clock size={16} className="text-yellow-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "contacted":
        return "bg-green-500/10 text-green-400 border-green-500/20";
      case "rejected":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      default:
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="w-full max-w-md">
          <div className="rounded-3xl border border-border bg-white/[0.02] p-8 backdrop-blur-sm">
            <h1 className="text-2xl font-bold text-foreground mb-6 text-center">Admin Login</h1>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted focus:border-border-hover focus:outline-none focus:ring-1 focus:ring-border-hover"
                  placeholder="Enter admin password"
                />
              </div>
              {error && (
                <p className="text-sm text-red-400">{error}</p>
              )}
              <Button type="submit" variant="primary" size="lg" className="w-full">
                Login
              </Button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <Button
            variant="secondary"
            onClick={() => setIsAuthenticated(false)}
          >
            Logout
          </Button>
        </div>

        <div className="mb-6 flex gap-2">
          <button
            onClick={() => setActiveTab("creators")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === "creators"
                ? "bg-white text-background"
                : "border border-border bg-white/5 text-muted hover:bg-white/10"
            }`}
          >
            Creator Applications ({creatorApplications.length})
          </button>
          <button
            onClick={() => setActiveTab("brands")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === "brands"
                ? "bg-white text-background"
                : "border border-border bg-white/5 text-muted hover:bg-white/10"
            }`}
          >
            Brand Inquiries ({brandApplications.length})
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12 text-muted">Loading...</div>
        ) : activeTab === "creators" ? (
          <div className="space-y-4">
            {creatorApplications.length === 0 ? (
              <div className="text-center py-12 text-muted">No creator applications yet</div>
            ) : (
              creatorApplications.map((app) => (
                <div
                  key={app.id}
                  className="rounded-2xl border border-border bg-white/[0.02] p-6 backdrop-blur-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-lg font-semibold text-foreground">
                          {app.channel_name}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(app.status)}`}
                        >
                          {app.status}
                        </span>
                      </div>
                      <div className="grid gap-2 text-sm text-muted">
                        <p><strong>Platform:</strong> {app.platform}</p>
                        <p><strong>Niche:</strong> {app.niche}</p>
                        <p><strong>Subscriber/Follower Count:</strong> {app.subscriber_follower_count}</p>
                        <p><strong>Email:</strong> {app.email}</p>
                        <p><strong>Content:</strong> {app.content_description}</p>
                        <p><strong>Submitted:</strong> {new Date(app.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => updateStatus("creator", app.id, "contacted")}
                        disabled={app.status === "contacted"}
                      >
                        Mark Contacted
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => updateStatus("creator", app.id, "rejected")}
                        disabled={app.status === "rejected"}
                      >
                        Mark Rejected
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {brandApplications.length === 0 ? (
              <div className="text-center py-12 text-muted">No brand inquiries yet</div>
            ) : (
              brandApplications.map((app) => (
                <div
                  key={app.id}
                  className="rounded-2xl border border-border bg-white/[0.02] p-6 backdrop-blur-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-lg font-semibold text-foreground">
                          {app.company_name}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(app.status)}`}
                        >
                          {app.status}
                        </span>
                      </div>
                      <div className="grid gap-2 text-sm text-muted">
                        <p><strong>Industry:</strong> {app.industry}</p>
                        <p><strong>Email:</strong> {app.email}</p>
                        <p><strong>Campaign Goals:</strong> {app.campaign_goals}</p>
                        <p><strong>Submitted:</strong> {new Date(app.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => updateStatus("brand", app.id, "contacted")}
                        disabled={app.status === "contacted"}
                      >
                        Mark Contacted
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => updateStatus("brand", app.id, "rejected")}
                        disabled={app.status === "rejected"}
                      >
                        Mark Rejected
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
