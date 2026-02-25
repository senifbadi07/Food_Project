import { useNavigate } from "react-router-dom";
import Image from "./image";
import Footer from "./footer";
import { useDispatch, useSelector } from "react-redux";
import { login } from "./authSlice";
import { useState, useEffect } from "react";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const error = useSelector(state => state.auth.error);
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/"); // Change "/" to dashboard if you have one
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    dispatch(login({ email, password }));
  };

  return (
    <div>
      <Image title="Login" />
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <div className="bg-red-100 rounded-lg px-12 py-10 w-full max-w-md text-center">

          {/* Email */}
          <div className="mb-8 text-left">
            <label className="block text-gray-600 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-gray-400 focus:outline-none focus:border-red-500 py-1"
            />
          </div>

          {/* Password */}
          <div className="mb-10 text-left">
            <label className="block text-gray-600 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-gray-400 focus:outline-none focus:border-red-500 py-1"
            />
          </div>

          {/* Error Message */}
          {error && <p className="text-red-600 mb-4">{error}</p>}

          {/* Login Button */}
          <button
            onClick={handleLogin}
            className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition"
          >
            Login
          </button>
        </div>

        {/* Footer Text */}
        <p className="mt-6 text-gray-800">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-red-500 cursor-pointer font-medium"
          >
            Create an account
          </span>
        </p>
      </div>
      <Footer />
    </div>
  );
}

export default Login;
