
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabaseClient";

export default function TradespersonDashboard() {
  const [leads, setLeads] = useState([]);
  const [debugUserId, setDebugUserId] = useState("");
  const [responses, setResponses] = useState([]);
  const [messages, setMessages] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submittingId, setSubmittingId] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      setDebugUserId(user?.id || "No user found");

      if (authError || !user) {
        setError("Please sign in to view your dashboard.");
        setLoading(false);
        return;
      }

      const { data: leadsData, error: leadsError } = await supabase
        .from("leads")
        .select(`
          id,
          job_id,
          tradesperson_id,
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
        setLoading(false);
        return;
      }

      const { data: responsesData, error: responsesError } =
        await supabase
          .from("job_responses")
          .select(`
            id,
            job_id,
            message,
            status,
            created_at,
            jobs (
              title,
              location,
              postcode
            )
          `)
          .eq("tradesperson_id", user.id)
          .order("created_at", { ascending: false });

      if (responsesError) {
        setError(responsesError.message);
      } else {
        setResponses(responsesData || []);
      }

      setLeads(leadsData || []);
      setLoading(false);
    }

    loadDashboard();
  }, []);

  async function submitResponse(lead) {
    const message = messages[lead.id]?.trim();

    if (!message) {
      setError("Please enter a message before responding.");
      return;
    }

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      setError("Please sign in again before responding.");
      return;
    }

    if (!lead.jobs?.id) {
      setError("Job details could not be loaded. Please try again.");
      return;
    }

    setError("");
    setSuccess("");
    setSubmittingId(lead.id);

    const { data, error: responseError } = await supabase
      .from("job_responses")
      .insert({
        job_id: lead.jobs.id,
        tradesperson_id: user.id,
        message: message,
      })
      .select("id, job_id, message, status, created_at")
      .single();

    if (responseError) {
      setError(responseError.message);
    } else {
      setResponses((previous) => [data, ...previous]);
      setMessages((previous) => ({
        ...previous,
        [lead.id]: "",
      }));
      setSuccess("Your response has been submitted successfully!");
    }

    setSubmittingId("");
  }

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

      <p style={{ fontSize: "12px", color: "#9CAFC8" }}>
        Diagnostic account ID: {debugUserId}
      </p>

      <section style={{
        marginTop: "35px",
        padding: "25px",
        background: "#111B2D",
        borderRadius: "12px",
      }}>
        <h3>New Leads</h3>

        {loading && <p>Loading your leads...</p>}

        {error && <p style={{ color: "#FF7777" }}>{error}</p>}

        {success && <p style={{ color: "#55DD99" }}>{success}</p>}

        {!loading && !error && leads.length === 0 && (
          <p>No matched jobs yet. New opportunities will appear here.</p>
        )}

        {leads.map((lead) => {
          const alreadyResponded = responses.some(
            (response) => response.job_id === lead.jobs?.id
          );

          return (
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

              {alreadyResponded ? (
                <p style={{ color: "#55DD99" }}>
                  You have already responded to this job.
                </p>
              ) : (
                <>
                  <textarea
                    value={messages[lead.id] || ""}
                    onChange={(event) =>
                      setMessages((previous) => ({
                        ...previous,
                        [lead.id]: event.target.value,
                      }))
                    }
                    placeholder="Introduce yourself and explain why you're suitable for this job..."
                    rows={4}
                    style={{
                      width: "100%",
                      marginTop: "15px",
                      padding: "12px",
                      borderRadius: "8px",
                      background: "#111B2D",
                      color: "white",
                      border: "1px solid #263750",
                      boxSizing: "border-box",
                    }}
                  />

                  <button
                    onClick={() => submitResponse(lead)}
                    disabled={submittingId === lead.id}
                    style={{
                      marginTop: "12px",
                      padding: "12px 20px",
                      background: "#168BFF",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                  >
                    {submittingId === lead.id
                      ? "Submitting..."
                      : "Respond to Job"}
                  </button>
                </>
              )}
            </article>
          );
        })}
      </section>

      <section style={{
        marginTop: "20px",
        padding: "25px",
        background: "#111B2D",
        borderRadius: "12px",
      }}>
        <h3>My Responses</h3>

        {responses.length === 0 ? (
          <p>Your job responses will appear here.</p>
        ) : (
          responses.map((response) => (
            <article key={response.id} style={{
              padding: "15px",
              marginTop: "12px",
              background: "#080D18",
              borderRadius: "8px",
              border: "1px solid #263750",
            }}>
              <h4>
                {response.jobs?.title || "Job details unavailable"}
              </h4>
              <p>Location: {response.jobs?.location || "Not specified"}</p>
              <p>Postcode: {response.jobs?.postcode || "Not specified"}</p>
              <p><strong>Your message:</strong></p>
              <p>{response.message}</p>
              <p>
                Response status: {response.status || "Submitted"}
              </p>
            </article>
          ))
        )}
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
