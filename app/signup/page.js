
"use client";

import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function SignupPage() {
  const [mode, setMode] = useState("signup");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("type");

    if (type === "customer" || type === "tradesperson") {
      setAccountType(type);
    }
  }, []);

  const inputStyle = {
    width: "100%",
    padding: "15px",
    marginBottom: "15px",
    background: "#17243A",
    color: "white",
    border: "1px solid #168BFF",
    borderRadius: "8px",
    fontSize: "16px",
    boxSizing: "border-box",
  };

  async function handleSignup(e) {
    e.preventDefault();
    setMessage("");

    if (!accountType) {
      setMessage("Please choose Customer or Tradesperson.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            phone,
            account_type: accountType,
          },
        },
      });

      if (error) throw error;

      setMessage(
        "Registration successful! Please check your email to confirm your account."
      );
    } catch (error) {
      setMessage(error.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("account_type")
        .eq("id", data.user.id)
        .single();

      if (profileError) throw profileError;

      if (profile.account_type === "customer") {
        window.location.href = "/customer/dashboard";
      } else if (profile.account_type === "tradesperson") {
        window.location.href = "/tradesperson/dashboard";
      } else {
        await supabase.auth.signOut();
        setMessage("Your account type could not be identified. Please contact support.");
      }
    } catch (error) {
      setMessage(error.message || "Sign-in failed. Please try again.");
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
      textAlign: "center",
    }}>
      <h1 style={{
        color: "#168BFF",
        fontSize: "42px",
        fontWeight: "900",
        letterSpacing: "3px",
      }}>
        TRADNEX
      </h1>

      <p>Work finds its way.</p>

      <div style={{
        maxWidth: "420px",
        margin: "30px auto",
      }}>
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setMessage("");
          }}
          style={{
            ...inputStyle,
            width: "48%",
            background: mode === "signup" ? "#168BFF" : "#17243A",
            cursor: "pointer",
          }}
        >
          Create Account
        </button>

        <button
          type="button"
          onClick={() => {
            setMode("login");
            setMessage("");
          }}
          style={{
            ...inputStyle,
            width: "48%",
            marginLeft: "4%",
            background: mode === "login" ? "#168BFF" : "#17243A",
            cursor: "pointer",
          }}
        >
          Sign In
        </button>

        <h2>
          {mode === "signup" ? "Create your account" : "Welcome back"}
        </h2>

        <form onSubmit={mode === "signup" ? handleSignup : handleLogin}>
          {mode === "signup" && (
            <>
              <p>Choose how you want to use TRADNEX.</p>

              <button
                type="button"
                onClick={() => setAccountType("customer")}
                style={{
                  ...inputStyle,
                  background: accountType === "customer" ? "#168BFF" : "#17243A",
                  cursor: "pointer",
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
                  cursor: "pointer",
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
                type="tel"
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </>
          )}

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
            type="password"
            placeholder="Password"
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
              cursor: "pointer",
            }}
          >
            {loading
              ? "Please wait..."
              : mode === "signup"
                ? "Create Account"
                : "Sign In"}
          </button>

          {message && (
            <p style={{ color: "#168BFF", marginTop: "20px" }}>
              {message}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}


