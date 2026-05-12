"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

export default function DonatePage() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);

    const form = new FormData(e.target);

    const { error } = await supabase.from("donations").insert({
      name: form.get("name"),
      phone: form.get("phone"),
      amount: Number(form.get("amount")),
      purpose: form.get("purpose"),
    });

    setLoading(false);

    if (!error) {
      toast.success("Donation submitted successfully!");
      e.target.reset();
    } else {
      toast.error("Something went wrong!");
      return;
    }
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="container-width py-16">
        {/* Title */}
        <h1 className="text-4xl font-bold text-green-800">Support Our Work</h1>

        <p className="mt-4 max-w-2xl text-slate-600">
          Your contribution helps us support education, relief, and development
          projects in Shibnagar.
        </p>

        {/* Layout */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {/* Form */}
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold">Donate Now</h2>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <input
                name="name"
                type="text"
                placeholder="Your Name"
                required
                className="w-full rounded-xl border p-3"
              />

              <input
                name="phone"
                type="text"
                placeholder="Phone Number"
                required
                className="w-full rounded-xl border p-3"
              />

              <input
                name="amount"
                type="number"
                placeholder="Amount (BDT)"
                required
                className="w-full rounded-xl border p-3"
              />

              <select
                name="purpose"
                required
                className="w-full rounded-xl border p-3"
              >
                <option value="">Select Donation Purpose</option>

                <option value="General Donation">General Donation</option>

                <option value="Education Support">Education Support</option>

                <option value="Relief Fund">Relief Fund</option>
              </select>

              <button
                type="submit"
                disabled={loading}
                className="primary-button w-full"
              >
                {loading ? "Saving..." : "Donate Now"}
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-6">
            {/* QR Section */}
            <div className="glass-card p-6 text-center">
              <h3 className="font-semibold">Mobile Payment</h3>

              <p className="mt-2 text-sm text-slate-600">
                Send via bKash / Nagad / Rocket
              </p>

              <div className="mt-4 rounded-xl bg-slate-200 p-10">QR CODE</div>
            </div>

            {/* Bank Info */}
            <div className="glass-card p-6">
              <h3 className="font-semibold">Bank Details</h3>

              <p className="mt-2 text-sm text-slate-600">
                Account Name: Amader Shibnagar
              </p>

              <p className="text-sm text-slate-600">Account No: XXXXXXXXX</p>

              <p className="text-sm text-slate-600">Bank: XYZ Bank</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
