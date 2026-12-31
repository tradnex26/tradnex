
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../../lib/supabaseClient";

export default function NewJobPage() {
  const [trades, setTrades] = useState([]);
  const [title, setTitle] = useState("");
  const [tradeId, setTradeId] = useState("");
  const [postcode, setPostcode] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadTrades() {
      const { data, error } = await supabase
        .from("trades")
        .select("id, name")
        .order("name");

      if (error) {
        setMessage("Could not load trades: " + error.message);
        return;
      }

      setTrades(data || []);
    }

    loadTrades();
  }, []);

  async function submitJob(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { data: { user }, error: userError } =
      await supabase.auth.getUser();

    if (userError || !user) {
      setMessage("Please log in before posting a job.");
      setLoading(false);
      return;
    }

    const { error } = await supabase
      .from("jobs")
      .insert([{
        customer_id: user.id,
        title,
        trade_id: tradeId,
        postcode: postcode.trim().toUpperCase(),
        location,
        description,
        status: "open"
      }]);

    setLoading(false);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Your job has been posted successfully!");
      setTitle("");
      setTradeId("");
      setPostcode("");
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
        gap: "12px"
      }}>
        <label>Job title</label>
        <input
          required
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="e.g. Bathroom tap replacement"
        />

        <label>Trade required</label>
        <select
          required
          value={tradeId}
          onChange={e => setTradeId(e.target.value)}
        >
          <option value="">Select a trade</option>
          {trades.map(trade => (
            <option key={trade.id} value={trade.id}>
              {trade.name}
            </option>
          ))}
        </select>

        <label>Postcode</label>
        <input
          required
          value={postcode}
          onChange={e => setPostcode(e.target.value)}
          placeholder="e.g. EH1 1YZ"
        />

        <label>Town or city</label>
        <input
          required
          value={location}
          onChange={e => setLocation(e.target.value)}
          placeholder="e.g. Edinburgh"
        />

        <label>Job description</label>
        <textarea
          required
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Describe the work required"
          rows="5"
        />

        <button
          type="submit"
          disabled={loading || trades.length === 0}
          style={{
            background: "#168BFF",
            color: "white",
            padding: "15px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          {loading ? "Posting..." : "Post Job"}
        </button>

        {message && <p>{message}</p>}
      </form>
    </main>
  );
}
