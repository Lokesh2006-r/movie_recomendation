import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Login({ onNavigate, setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = async (e) => {
    e.preventDefault();
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      setUser(userCred.user);
      alert("Login successful!");
      onNavigate("home");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
      <h1 className="text-2xl font-bold mb-6">Login</h1>
      <form onSubmit={login} className="flex flex-col gap-3 w-80">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-2 rounded text-black"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-2 rounded text-black"
          required
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button className="bg-green-600 py-2 rounded mt-3 hover:bg-green-700">
          Login
        </button>
      </form>
      <p className="mt-4">
        Don’t have an account?{" "}
        <button
          onClick={() => onNavigate("signup")}
          className="text-blue-400 underline"
        >
          Sign Up
        </button>
      </p>
    </div>
  );
}
