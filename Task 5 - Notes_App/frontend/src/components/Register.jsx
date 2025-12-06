import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const Register = ({ setUser }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("/api/users/register", {
        username,
        email,
        password,
      });
      localStorage.setItem("token", data.token);
      toast.success("Registration successful!");
      setUser(data);
      navigate("/");
    } catch (error) {
      setError(error.response?.data?.message || "Server error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 p-4">
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl p-8 rounded-2xl w-full max-w-md">
        <h2 className="text-3xl font-semibold mb-6 text-center text-white tracking-wide">
          Register
        </h2>

        {error && <p className="text-red-400 mb-4 text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 
                   text-white placeholder-gray-300 focus:outline-none 
                   focus:border-blue-400 focus:ring-2 focus:ring-blue-500/40"
            required
          />

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 
                   text-white placeholder-gray-300 focus:outline-none 
                   focus:border-blue-400 focus:ring-2 focus:ring-blue-500/40"
            required
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 
                   text-white placeholder-gray-300 focus:outline-none 
                   focus:border-blue-400 focus:ring-2 focus:ring-blue-500/40"
            required
          />

          <button
            className="w-full py-3 rounded-xl bg-green-600 text-white font-semibold 
                   hover:bg-green-700 transition-all duration-300 shadow-lg"
          >
            Register
          </button>
        </form>

        <p className="mt-5 text-center text-gray-300">
          Already have an account?{" "}
          <Link to="/login" className="text-green-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
