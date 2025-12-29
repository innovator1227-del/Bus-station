import { useState } from "react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Logging in as ${username}`);
  };

  return (
    <div style={{
      maxWidth: "400px",
      margin: "60px auto",
      padding: "30px",
      border: "1px solid #ddd",
      borderRadius: "8px"
    }}>
      <h2 style={{ color: "green" }}>Welcome to Bahirdar Bus station</h2>
      <p>Sign in to your account</p>

      <form onSubmit={handleLogin}>
        <label>Username</label>
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px" }}>
          <label>
            <input type="checkbox" /> Remember Me
          </label>
          <span style={{ color: "green", cursor: "pointer" }}>
            Forgot Password?
          </span>
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Log In
        </button>
      </form>

      <p style={{ marginTop: "15px", textAlign: "center" }}>
        Don’t have an account? <span style={{ color: "green" }}>Sign Up</span>
      </p>
    </div>
  );
}
