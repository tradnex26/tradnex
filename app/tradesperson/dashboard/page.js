
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabaseClient";

export default function TradespersonDashboard() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadLeads() {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        setError("Please sign in to view your dashboard.");
        setLoading(false);
        return;
      }

      const { data, error: leadsError } = await supabase
        .from("leads")
        .select(`
          id,
          status,
          created_at,
          jobs (
            id,
            title,
            description,
            trade_id,
            postcode,
            location,
            created_at
          )
        `)
        .eq("tradesperson_id", user.id)
        .order("created_at", { ascending: false });

      if (leadsError) {
        setError(leadsError.message);
      } else {
        setLeads(data || []);
      }

      setLoading(false);
    }

    loadLeads();
  }, []);

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080D18",
      color: "white",
      fontFamily: "Arial, sans-serif",
      padding: "40px",
    }}>
      <h1>TRADNEX</h1>
      <p style={{ color: "#168BFF" }}>Work finds its way.</p>

      <h2>Tradesperson Dashboard</h2>
      <p>Welcome to your TRADNEX workspace.</p>

      <section style={{
        marginTop: "35px",
        padding: "25px",
        background: "#111B2D",
        borderRadius: "12px",
      }}>
        <h3>New Leads</h3>

        {loading && <p>Loading your leads...</p>}

        {error && <p style={{ color: "#FF7777" }}>{error}</p>}

        {!loading && !error && leads.length === 0 && (
          <p>No matched jobs yet. New opportunities will appear here.</p>
        )}

        {leads.map((lead) => (
          <article key={lead.id} style={{
            padding: "18px",
            marginTop: "15px",
            background: "#080D18",
            borderRadius: "10px",
            border: "1px solid #263750",
          }}>
            <h3>{lead.jobs?.title || "Job details unavailable"}</h3>
            <p>{lead.jobs?.description}</p>
            <p>Location: {lead.jobs?.location || "Not specified"}</p>
            <p>Postcode: {lead.jobs?.postcode || "Not specified"}</p>
            <p>Lead status: {lead.status}</p>
          </article>
        ))}
      </section>

      <section style={{
        marginTop: "20px",
        padding: "25px",
        background: "#111B2D",
        borderRadius: "12px",
      }}>
        <h3>My Responses</h3>
        <p>Your job responses will appear here.</p>
      </section>

      <section style={{
        marginTop: "20px",
        padding: "25px",
        background: "#111B2D",
        borderRadius: "12px",
      }}>
        <h3>My Profile</h3>
        <p>Manage your trade and business details.</p>
      </section>
    </main>
  );
}


      
