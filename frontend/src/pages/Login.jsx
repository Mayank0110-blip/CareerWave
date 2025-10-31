import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setToken, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      const { token, user } = res.data;

      // ✅ Store token and user in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      setToken(token);
      setUser(user);

      // ✅ Redirect based on role
      if (user.role === "employee" || user.role === "admin") {
        navigate("/employee-dashboard");
      } else if (user.role === "candidate") {
        navigate("/candidate-dashboard");
      } else {
        navigate("/"); // fallback
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert(err.response?.data?.message || "Invalid credentials. Try again.");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-amber-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg px-8 pt-6 pb-8 w-96"
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-amber-700">
          CareerWave 🌊 Login
        </h2>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:border-amber-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-amber-600 text-white font-semibold py-2 rounded-md hover:bg-amber-700 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
