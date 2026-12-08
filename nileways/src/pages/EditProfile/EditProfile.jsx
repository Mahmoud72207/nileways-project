import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Lock,
  Camera,
  Trash2,
  User,
  Mail,
  Phone,
  Globe,
  Award,
  Clock,
  Check,
  CheckCircle2,
} from "lucide-react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { supabase } from "../../lib/supabase";

import "./EditProfile.css";

const TIMEZONE_OPTIONS = [
  "Egypt (GMT+2 · Cairo)",
  "United Kingdom (GMT+0 · London)",
  "United Arab Emirates (GMT+4 · Dubai)",
  "Saudi Arabia (GMT+3 · Riyadh)",
  "United States (GMT-5 · New York)",
  "France (GMT+1 · Paris)",
  "Germany (GMT+1 · Berlin)",
];

function compressAvatarImage(file, maxSize = 160, quality = 0.75) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = maxSize;
        canvas.height = maxSize;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Could not process image."));
          return;
        }

        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;

        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, maxSize, maxSize);

        const compressedDataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve(compressedDataUrl);
      };

      img.onerror = () => reject(new Error("Invalid image file."));

      if (typeof reader.result === "string") {
        img.src = reader.result;
      } else {
        reject(new Error("Failed to read image."));
      }
    };

    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.readAsDataURL(file);
  });
}

function EditProfile() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const redirectTimerRef = useRef(null);

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [countryTimezone, setCountryTimezone] = useState(TIMEZONE_OPTIONS[0]);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [lastUpdatedLabel, setLastUpdatedLabel] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    let mounted = true;

    async function loadProfile() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        if (mounted) navigate("/login", { replace: true });
        return;
      }

      if (!mounted) return;

      const currentUser = session.user;
      const meta = currentUser.user_metadata || {};

      const formattedDate =
        meta.last_updated_label ||
        new Date(
          currentUser.updated_at || currentUser.created_at || Date.now()
        ).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        });

      setUser(currentUser);
      setFullName(meta.full_name || currentUser.email?.split("@")[0] || "");
      setPhone(meta.phone || "");
      setCountryTimezone(meta.country_timezone || TIMEZONE_OPTIONS[0]);
      setAvatarUrl(meta.avatar_url || "");
      setLastUpdatedLabel(formattedDate);
      setLoading(false);
    }

    loadProfile();

    return () => {
      mounted = false;
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, [navigate]);

  async function handlePhotoSelect(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setError("");
    setSuccess("");

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (JPG, PNG, or GIF).");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      return;
    }

    try {
      const optimizedAvatar = await compressAvatarImage(file, 160, 0.75);
      setAvatarUrl(optimizedAvatar);
    } catch (imgErr) {
      console.error("Avatar processing error:", imgErr);
      setError("Could not process this image. Please try another photo.");
    }
  }

  function handleRemovePhoto() {
    setAvatarUrl("");
    setError("");
    setSuccess("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSave(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!fullName.trim()) {
      setError("Full Name is required.");
      return;
    }

    try {
      setSaving(true);

      const nowFormatted = new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

      const { data, error: updateError } = await supabase.auth.updateUser({
        data: {
          full_name: fullName.trim(),
          phone: phone.trim(),
          country_timezone: countryTimezone,
          avatar_url: avatarUrl,
          last_updated_label: nowFormatted,
        },
      });

      if (updateError) {
        throw updateError;
      }

      if (data?.user) {
        setUser(data.user);
      }

      setLastUpdatedLabel(nowFormatted);
      setSuccess("Your profile changes have been saved successfully.");
      redirectTimerRef.current = setTimeout(() => {
        navigate("/profile");
      }, 900);
    } catch (err) {
      console.error("Update profile error:", err);
      setError(err.message || "Could not save profile changes.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="edit-profile-page">
          <div className="edit-profile-container">
            <p className="edit-profile-loading">Loading profile settings...</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <Navbar />

      <main className="edit-profile-page">
        <div className="edit-profile-container">
          {/* Back Link */}
          <Link to="/profile" className="edit-profile-back">
            <ArrowLeft size={14} />
            <span>Back to Profile</span>
          </Link>

          {/* Header */}
          <div className="edit-profile-header">
            <div>
              <h1>Edit Your Profile</h1>
              <p>Update your personal information and contact preferences.</p>
            </div>

            <span className="edit-secure-badge">
              <Lock size={12} />
              Secure Session
            </span>
          </div>

          {/* Form Card */}
          <form className="edit-profile-card" onSubmit={handleSave}>
            {/* Profile Avatar Section */}
            <div className="edit-avatar-section">
              <div className="edit-avatar-preview">
                {avatarUrl ? (
                  <img src={avatarUrl} alt={fullName} />
                ) : (
                  <div className="edit-avatar-fallback">{initials || "NW"}</div>
                )}

                <button
                  type="button"
                  className="edit-avatar-cam-badge"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Upload profile photo"
                  disabled={saving}
                >
                  <Camera size={12} />
                </button>
              </div>

              <div className="edit-avatar-controls">
                <h3>Profile Avatar</h3>

                <div className="edit-avatar-buttons">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png, image/jpeg, image/gif"
                    onChange={handlePhotoSelect}
                    hidden
                  />

                  <button
                    type="button"
                    className="edit-change-photo-btn"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={saving}
                  >
                    <Camera size={14} />
                    <span>Change Photo</span>
                  </button>

                  {avatarUrl && (
                    <button
                      type="button"
                      className="edit-remove-photo-btn"
                      onClick={handleRemovePhoto}
                      disabled={saving}
                    >
                      <Trash2 size={14} />
                      <span>Remove</span>
                    </button>
                  )}
                </div>

                <p className="edit-avatar-hint">
                  • JPG, GIF or PNG. Max size of 5MB.
                </p>
              </div>
            </div>

            <div className="edit-divider" />

            {/* Personal Information Section */}
            <div className="edit-section-title-row">
              <h2>Personal Information</h2>
              <span>REQUIRED FIELDS *</span>
            </div>

            <div className="edit-form-grid">
              {/* Full Name */}
              <div className="edit-field">
                <label htmlFor="edit-fullname">Full Name *</label>
                <div className="edit-input-wrap">
                  <User size={15} className="edit-input-icon" />
                  <input
                    id="edit-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Enter your full name"
                    required
                    disabled={saving}
                  />
                </div>
              </div>

              {/* Email Address (Read-only Verified) */}
              <div className="edit-field">
                <div className="edit-label-row">
                  <label htmlFor="edit-email">Email Address *</label>
                  <span className="edit-verified-tag">
                    <CheckCircle2 size={11} />
                    Verified
                  </span>
                </div>

                <div className="edit-input-wrap edit-input-disabled">
                  <Mail size={15} className="edit-input-icon" />
                  <input
                    id="edit-email"
                    type="email"
                    value={user?.email || ""}
                    disabled
                    readOnly
                  />
                  <Lock size={13} className="edit-input-lock" />
                </div>

                <small className="edit-field-help">
                  Primary contact for voyage confirmations and boarding passes.
                </small>
              </div>

              {/* Phone Number */}
              <div className="edit-field">
                <div className="edit-label-row">
                  <label htmlFor="edit-phone">Phone Number</label>
                  <span className="edit-sub-tag">SMS Updates</span>
                </div>

                <div className="edit-input-wrap">
                  <Phone size={15} className="edit-input-icon" />
                  <input
                    id="edit-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="+20 102 345 6789"
                    disabled={saving}
                  />
                </div>
              </div>

              {/* Country & Timezone */}
              <div className="edit-field">
                <label htmlFor="edit-timezone">Country & Timezone</label>
                <div className="edit-input-wrap">
                  <Globe size={15} className="edit-input-icon" />
                  <select
                    id="edit-timezone"
                    value={countryTimezone}
                    onChange={(e) => {
                      setCountryTimezone(e.target.value);
                      if (error) setError("");
                    }}
                    disabled={saving}
                  >
                    {TIMEZONE_OPTIONS.map((tz) => (
                      <option key={tz} value={tz}>
                        {tz}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Member Status Banner */}
            <div className="edit-status-banner">
              <div className="edit-status-left">
                <div className="edit-status-icon">
                  <Award size={18} />
                </div>

                <div>
                  <div className="edit-status-title">
                    <strong>Member Status</strong>
                    <span className="edit-tier-badge">
                      PHARAOH'S CIRCLE
                    </span>
                  </div>
                  <p>
                    Tier privileges & concierge are synchronized with this
                    profile.
                  </p>
                </div>
              </div>

              <div className="edit-status-updated">
                <Clock size={12} />
                <span>Last updated: {lastUpdatedLabel}</span>
              </div>
            </div>

            {error && (
              <p className="edit-message edit-message-error" role="alert">
                {error}
              </p>
            )}

            {success && (
              <p className="edit-message edit-message-success" role="status">
                {success}
              </p>
            )}

            <div className="edit-divider" />

            {/* Footer Buttons */}
            <div className="edit-actions">
              <Link to="/profile" className="edit-cancel-btn">
                Cancel
              </Link>

              <button
                type="submit"
                className="edit-save-btn"
                disabled={saving}
              >
                <Check size={15} />
                <span>{saving ? "Saving..." : "Save Changes"}</span>
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default EditProfile;