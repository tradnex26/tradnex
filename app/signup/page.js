
"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function SignupPage() {
  const [accountType, setAccountType] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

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
            full_name: fullName,
            phone,
            account_type: accountType
          }
        }
      });

      if (error) throw error;

      if (data.session && data.user) {
        const { error: profileError } = await supabase
          .from("profiles")
          .upsert({
            id: data.user.id,
            full_name: fullName,
            email,
            phone,
            account_type: accountType
          });

        if (profileError) throw profileError;
      }

      setMessage(
        data.session
          ? "Your account has been created successfully!"
          : "Registration started! Please check your email to confirm your account."
      );
    } catch (error) {
      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = {
    width: "100%",
    padding: "15px",
    marginBottom: "15px",
    background: "#17243A",
    color: "white",
    border: "1px solid #168BFF",
    borderRadius: "8px",
    fontSize: "16px",
    boxSizing: "border-box"
  };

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

      <h2 style={{ marginTop: "35px" }}>
        Create your account
      </h2>

      <p>Choose how you want to use TRADNEX.</p>

      <form
        onSubmit={handleSignup}
        style={{ maxWidth: "420px", margin: "30px auto" }}
      >
        <button
          type="button"
          onClick={() => setAccountType("customer")}
          style={{
            ...inputStyle,
            background: accountType === "customer" ? "#168BFF" : "#17243A",
            cursor: "pointer"
          }}
        >
          Find a Tradesperson
          <br />
          <small>I'm a Customer</small>
        </button>

        <button
          type="button"
          onClick={() => setAccountType("tradesperson")}
          style={{
            ...inputStyle,
            background: accountType === "tradesperson" ? "#168BFF" : "#17243A",
            cursor: "pointer"
          }}
        >
          Find Work
          <br />
          <small>I'm a Tradesperson</small>
        </button>

        <input
          style={inputStyle}
          placeholder="Full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

        <input
          style={inputStyle}
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          style={inputStyle}
          type="tel"
          placeholder="Phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <input
          style={inputStyle}
          type="password"
          placeholder="Create password (at least 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "17px",
            background: "#168BFF",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          {loading ? "Creating account..." : "Create Account"}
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


