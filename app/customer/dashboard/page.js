
"use client";

import { useState } from "react";

export default function CustomerDashboard() {
  const [jobs, setJobs] = useState([]);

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

      {jobs.length === 0 ? (
        <p>You haven't posted any jobs yet.</p>
      ) : (
        jobs.map((job, index) => (
          <p key={index}>{job}</p>
        ))
      )}
    </main>
  );
}
