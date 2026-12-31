
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabaseClient";

export default function CustomerDashboard() {
  const [jobs, setJobs] = useState([]);
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        setError("Please sign in to view your dashboard.");
        setLoading(false);
        return;
      }

      const { data: jobsData, error: jobsError } = await supabase
        .from("jobs")
        .select("id, title, description, postcode, location, status, created_at")
        .eq("customer_id", user.id)
        .order("created_at", { ascending: false });

      if (jobsError) {
        setError(jobsError.message);
        setLoading(false);
        return;
      }

      setJobs(jobsData || []);

      if (jobsData && jobsData.length > 0) {
        const jobIds = jobsData.map((job) => job.id);

        const { data: responsesData, error: responsesError } =
          await supabase
            .from("job_responses")
            .select("id, job_id, tradesperson_id, message, status, created_at")
            .in("job_id", jobIds)
            .order("created_at", { ascending: false });

        if (responsesError) {
          setError(responsesError.message);
        } else {
          setResponses(responsesData || []);
        }
      }

      setLoading(false);
    }

    loadDashboard();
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

      <h2>Customer Dashboard</h2>
      <p>Welcome to your TRADNEX account.</p>

      <button
        style={{
          background: "#168BFF",
          color: "white",
          padding: "14px 22px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
        onClick={() => window.location.href = "/customer/jobs/new"}
      >
        Post a New Job
      </button>

      <h2 style={{ marginTop: "40px" }}>My Jobs</h2>

      {loading && <p>Loading your jobs...</p>}

      {error && (
        <p style={{ color: "#FF7777" }}>{error}</p>
      )}

      {!loading && !error && jobs.length === 0 && (
        <p>You haven't posted any jobs yet.</p>
      )}

      {jobs.map((job) => {
        const jobResponses = responses.filter(
          (response) => response.job_id === job.id
        );

        return (
          <article key={job.id} style={{
            padding: "22px",
            marginTop: "20px",
            background: "#111B2D",
            borderRadius: "12px",
            border: "1px solid #263750",
          }}>
            <h3>{job.title}</h3>

            <p>{job.description}</p>

            <p>Location: {job.location || "Not specified"}</p>
            <p>Postcode: {job.postcode || "Not specified"}</p>
            <p>Job status: {job.status}</p>

            <h3 style={{ color: "#168BFF", marginTop: "25px" }}>
              Tradesperson Responses ({jobResponses.length})
            </h3>

            {jobResponses.length === 0 ? (
              <p>No responses received yet. We'll show them here when tradespeople respond.</p>
            ) : (
              jobResponses.map((response) => (
                <div key={response.id} style={{
                  marginTop: "15px",
                  padding: "16px",
                  background: "#080D18",
                  borderRadius: "8px",
                  border: "1px solid #263750",
                }}>
                  <p style={{ color: "#168BFF" }}>
                    Tradesperson ID: {response.tradesperson_id}
                  </p>

                  <p>{response.message}</p>

                  <p>
                    Response status: {response.status || "Submitted"}
                  </p>
                </div>
              ))
            )}
          </article>
        );
      })}
    </main>
  );
}
