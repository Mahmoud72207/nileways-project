
import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import AuthLayout from "../../components/AuthLayout/AuthLayout";
import { supabase } from "../../lib/supabase";

import "./Register.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (!termsAccepted) {
      setError("Please accept the Terms & Conditions.");
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
          },
          emailRedirectTo: `${window.location.origin}/login`,
        },
      });

      if (error) {
        throw error;
      }

      if (data.session) {
        setSuccess("Your account has been created successfully!");
      } else if (data.user) {
        setSuccess(
          "Your account was created. Please check your email to confirm your account."
        );
      } else {
        setError("We couldn't complete your registration. Please try again.");
        return;
      }

      setFullName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setTermsAccepted(false);

    } catch (error) {
      console.error("Registration error:", error);

      const message = error.message?.toLowerCase() || "";

      if (message.includes("rate limit")) {
        setError(
          "Email sending limit reached. Please wait before trying again."
        );
      } else if (
        message.includes("already registered") ||
        message.includes("already been registered")
      ) {
        setError("This email is already registered. Please log in.");
      } else if (message.includes("password")) {
        setError(error.message);
      } else {
        setError(error.message || "Something went wrong. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="register-content">

        {/* Heading */}
        <div className="register-heading">
          <h1>Create Your Account</h1>
          <p>Join us and get started today.</p>
        </div>

        {/* Google Sign Up - Temporarily Disabled */}
        <button
          type="button"
          className="register-google-btn"
          disabled
          title="Google registration will be available later"
        >
          <span className="google-icon">G</span>
          <span>Sign up with Google</span>
        </button>

        {/* Divider */}
        <div className="register-divider">
          <span></span>
          <p>OR</p>
          <span></span>
        </div>

        {/* Register Form */}
        <form className="register-form" onSubmit={handleSubmit}>

          {/* Full Name */}
          <div className="register-field">
            <label htmlFor="register-name">Full Name</label>

            <input
              type="text"
              id="register-name"
              name="fullName"
              placeholder="Jane Doe"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          {/* Email */}
          <div className="register-field">
            <label htmlFor="register-email">Email Address</label>

            <input
              type="email"
              id="register-email"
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
          <div className="register-field">
            <label htmlFor="register-password">Password</label>

            <div className="register-password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="register-password"
                name="password"
                placeholder="••••••••••••"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
                disabled={loading}
              />

              <button
                type="button"
                className="register-password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="register-field">
            <label htmlFor="register-confirm-password">
              Confirm Password
            </label>

            <div className="register-password-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="register-confirm-password"
                name="confirmPassword"
                placeholder="••••••••••••"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                disabled={loading}
              />

              <button
                type="button"
                className="register-password-toggle"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>
            </div>
          </div>

          {/* Terms */}
          <label className="register-terms">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              disabled={loading}
            />

            <span>
              I agree to the Terms & Conditions and Privacy Policy
            </span>
          </label>

          {/* Error */}
          {error && (
            <p className="register-error" role="alert">
              {error}
            </p>
          )}

          {/* Success */}
          {success && (
            <p className="register-success" role="status">
              {success}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="register-submit"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        {/* Login Link */}
        <div className="register-login">
          <span>Already have an account?</span>

          <Link to="/login">Log In</Link>
        </div>

      </div>
    </AuthLayout>
  );
}

export default Register;
