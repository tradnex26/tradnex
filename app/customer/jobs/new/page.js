
"use client";

import { useState } from "react";
import { supabase } from "../../../../lib/supabaseClient";

export default function NewJobPage() {
  const [trade, setTrade] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function submitJob(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      setMessage("Please log in before posting a job.");
      setLoading(false);
      return;
    }

    const { error } = await supabase
      .from("jobs")
      .insert([{
        customer_id: user.id,
        trade,
        location,
        description,
        status: "open"
      }]);

    setLoading(false);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Your job has been posted successfully!");
      setTrade("");
      setLocation("");
      setDescription("");
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080D18",
      color: "white",
      fontFamily: "Arial, sans-serif",
      padding: "40px"
    }}>
      <h1>TRADNEX</h1>
      <p style={{ color: "#168BFF" }}>Work finds its way.</p>

      <h2>Post a New Job</h2>
      <p>Tell us what work you need completed.</p>

      <form onSubmit={submitJob} style={{
        maxWidth: "500px",
        display: "grid",
        gap: "18px"
      }}>
        <label>Trade required</label>
        <input required value={trade}
          onChange={e => setTrade(e.target.value)}
          placeholder="e.g. Plumber"
        />

        <label>Job location</label>
        <input required value={location}
          onChange={e => setLocation(e.target.value)}
          placeholder="Town or postcode"
        />

        <label>Job description</label>
        <textarea required value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Describe the work required"
          rows="5"
        />

        <button type="submit" disabled={loading} style={{
          background: "#168BFF",
          color: "white",
          padding: "15px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}>
          {loading ? "Posting..." : "Post Job"}
        </button>

        {message && <p>{message}</p>}
      </form>
    </main>
  );
}
