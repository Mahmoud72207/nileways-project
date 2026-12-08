
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import AuthLayout from "../../components/AuthLayout/AuthLayout";
import { supabase } from "../../lib/supabase";

import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    try {
      setLoading(true);

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        throw error;
      }

      if (data.user) {
        navigate("/", { replace: true });
      }

    } catch (error) {
      console.error("Login error:", error);

      const message = error.message?.toLowerCase() || "";

      if (message.includes("invalid login credentials")) {
        setError("Invalid email or password.");
      } else if (message.includes("email not confirmed")) {
        setError("Please confirm your email before logging in.");
      } else if (message.includes("too many requests")) {
        setError("Too many attempts. Please wait and try again.");
      } else {
        setError(error.message || "Something went wrong. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="login-content">

        {/* Logo Text */}
        <div className="login-brand">
          NileWays
        </div>

        {/* Heading */}
        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Log in to continue your journey.</p>
        </div>

        {/* Login Form */}
        <form className="login-form" onSubmit={handleSubmit}>

          {/* Email */}
          <div className="login-field">
            <label htmlFor="login-email">Email Address</label>

            <input
              type="email"
              id="login-email"
              name="email"
              placeholder="name@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          {/* Password */}
          <div className="login-field">
            <label htmlFor="login-password">Password</label>

            <div className="login-password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="login-password"
                name="password"
                placeholder="••••••••"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />

              <button
                type="button"
                className="login-password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {/* Remember Me / Forgot Password */}
          <div className="login-options">
            <label className="login-remember">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />

              <span>Remember Me</span>
            </label>

            <button
              type="button"
              className="login-forgot"
              onClick={() => {
                setError("Password recovery will be available soon.");
              }}
            >
              Forgot Password?
            </button>
          </div>

          {/* Error */}
          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading ? "Logging In..." : "Log In"}
          </button>

        </form>

        {/* Register Link */}
        <div className="login-register">
          <span>Don't have an account?</span>

          <Link to="/register">Sign Up</Link>
        </div>

      </div>
    </AuthLayout>
  );
}

export default Login;
