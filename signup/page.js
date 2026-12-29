
"use client";

import { useState } from "react";

export default function SignupPage() {
  const [accountType, setAccountType] = useState("");

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080D18",
      color: "white",
      fontFamily: "Arial, sans-serif",
      padding: "50px 20px",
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

      <h2 style={{ marginTop: "50px" }}>
        Create your account
      </h2>

      <p>Choose how you want to use TRADNEX.</p>

      <div style={{
        maxWidth: "420px",
        margin: "35px auto"
      }}>
        <button
          onClick={() => setAccountType("customer")}
          style={{
            width: "100%",
            padding: "25px",
            marginBottom: "20px",
            background: accountType === "customer" ? "#168BFF" : "#17243A",
            color: "white",
            border: "2px solid #168BFF",
            borderRadius: "12px",
            cursor: "pointer",
            fontSize: "18px"
          }}
        >
          Find a Tradesperson
          <br />
          <small>I'm a Customer</small>
        </button>

        <button
          onClick={() => setAccountType("tradesperson")}
          style={{
            width: "100%",
            padding: "25px",
            background: accountType === "tradesperson" ? "#168BFF" : "#17243A",
            color: "white",
            border: "2px solid #168BFF",
            borderRadius: "12px",
            cursor: "pointer",
            fontSize: "18px"
          }}
        >
          Find Work
          <br />
          <small>I'm a Tradesperson</small>
        </button>

        {accountType && (
          <p style={{ color: "#168BFF", marginTop: "25px" }}>
            {accountType === "customer"
              ? "Customer account selected."
              : "Tradesperson account selected."}
          </p>
        )}
      </div>
    </main>
  );
}
