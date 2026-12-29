
"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function SignupPage() {
  const [accountType, setAccountType] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSignup(e) {
    e.preventDefault();
    setMessage("");

    if (!accountType) {
      setMessage("Please choose Customer or Tradesperson.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            account_type: accountType,
          },
        },
      });

      if (error) throw error;

      setMessage(
        data.session
          ? "Account created successfully!"
          : "Account created! Please check your email to confirm."
      );
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080D18",
      color: "white",
      fontFamily: "Arial, sans-serif",
      padding: "40px 20px",
      textAlign: "center"
    }}>
      <h1 style={{
        color: "#168BFF",
        fontSize: "42px",
        fontWeight: "900",
        letterSpacing: "3px"
      }}>
        TRADNEX
      </h1>

      <p>Work finds its way.</p>

      <h2>Create your account</h2>
      <p>Choose how you want to use TRADNEX.</p>

      <form onSubmit={handleSignup} style={{
        maxWidth: "420px",
        margin: "30px auto"
      }}>
        <button type="button"
          onClick={() => setAccountType("customer")}
          style={{
            width: "100%",
            padding: "22px",
            marginBottom: "15px",
            background: accountType === "customer" ? "#168BFF" : "#17243A",
            color: "white",
            border: "2px solid #168BFF",
            borderRadius: "12px",
            cursor: "pointer",
            fontSize: "18px"
          }}>
          Find a Tradesperson
          <br />
          <small>I'm a Customer</small>
        </button>

        <button type="button"
          onClick={() => setAccountType("tradesperson")}
          style={{
            width: "100%",
            padding: "22px",
            marginBottom: "25px",
            background: accountType === "tradesperson" ? "#168BFF" : "#17243A",
            color: "white",
            border: "2px solid #168BFF",
            borderRadius: "12px",
            cursor: "pointer",
            fontSize: "18px"
          }}>
          Find Work
          <br />
          <small>I'm a Tradesperson</small>
        </button>

        <input
          type="text"
          placeholder="Full name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
          style={inputStyle}
        />

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password (minimum 6 characters)"
          value={password}
          onChange={e => setPassword(e.target.value)}
          minLength={6}
          required
          style={inputStyle}
        />

        <button type="submit" disabled={loading}
          style={{
            width: "100%",
            padding: "18px",
            background: "#168BFF",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer"
          }}>
          {loading ? "Creating account..." : "Sign Up"}
        </button>

        {message && (
          <p style={{ color: "#168BFF", marginTop: "20px" }}>
            {message}
          </p>
        )}
      </form>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "16px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #168BFF",
  background: "#17243A",
  color: "white",
  fontSize: "16px"
};



     
