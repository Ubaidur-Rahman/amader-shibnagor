"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function AdminDashboard() {
  const [donations, setDonations] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      setLoading(true);
      setError(null);

      const { data: donationsData, error: dError } = await supabase
        .from("donations")
        .select("*");

      const { data: projectsData, error: pError } = await supabase
        .from("projects")
        .select("*");

      if (dError || pError) {
        console.log("Supabase error:", dError || pError);
        setError("Failed to load data");
        return;
      }

      setDonations(donationsData ?? []);
      setProjects(projectsData ?? []);
    } catch (err) {
      console.log("Unexpected error:", err);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const totalDonations = (donations || []).reduce(
    (sum, d) => sum + (d.amount || 0),
    0
  );

  /* =========================
     LOADING STATE
  ========================= */
  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center px-4">
          <div className="animate-pulse text-green-700 text-lg sm:text-xl font-semibold">
            Loading dashboard...
          </div>
          <p className="text-sm text-slate-500 mt-2">Fetching latest data</p>
        </div>
      </main>
    );
  }

  /* =========================
     ERROR STATE
  ========================= */
  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="text-center">
          <p className="text-red-500 font-medium">{error}</p>

          <button
            onClick={fetchData}
            className="mt-4 rounded-full bg-red-500 px-4 py-2 text-white"
          >
            Retry
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="container-width py-6 sm:py-10">
        {/* =========================
            HEADER (MOBILE FIXED)
        ========================= */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-green-800">
            Admin Dashboard
          </h1>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <button
              onClick={fetchData}
              className="w-full sm:w-auto rounded-full bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-700"
            >
              Refresh
            </button>

            <Link
              href="/admin/projects"
              className="primary-button w-full sm:w-auto"
            >
              Manage Projects
            </Link>
          </div>
        </div>

        {/* =========================
            STATS (MOBILE GRID FIX)
        ========================= */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="glass-card p-4 sm:p-6 text-center">
            <p className="text-sm text-slate-500">Total Donations</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-green-700">
              ৳{totalDonations}
            </h2>
          </div>

          <div className="glass-card p-4 sm:p-6 text-center">
            <p className="text-sm text-slate-500">Total Projects</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold">
              {projects.length}
            </h2>
          </div>

          <div className="glass-card p-4 sm:p-6 text-center">
            <p className="text-sm text-slate-500">System Status</p>
            <h2 className="mt-2 text-xl sm:text-2xl font-bold text-blue-600">
              Active
            </h2>
          </div>
        </div>

        {/* =========================
            DONATIONS SECTION
        ========================= */}
        <div className="mt-8 sm:mt-10">
          <h2 className="text-lg sm:text-xl font-semibold">Recent Donations</h2>

          <div className="mt-4 space-y-3">
            {donations.length === 0 ? (
              <p className="text-sm text-slate-500">No donations yet.</p>
            ) : (
              donations.slice(0, 5).map((d) => (
                <div
                  key={d.id}
                  className="glass-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-4"
                >
                  <div>
                    <p className="font-medium">{d.name}</p>
                    <p className="text-sm text-slate-500">{d.purpose}</p>
                  </div>

                  <p className="font-bold text-green-700">৳{d.amount}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
