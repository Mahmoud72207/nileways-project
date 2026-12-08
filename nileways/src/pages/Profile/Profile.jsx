import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  Calendar,
  MapPin,
  Pencil,
  Compass,
  Bookmark,
  ArrowUpRight,
  LogOut,
  Clock,
  Users,
} from "lucide-react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { supabase } from "../../lib/supabase";

import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trips, setTrips] = useState([]);
  const [tripsLoading, setTripsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all"); // all | upcoming | past

  useEffect(() => {
    window.scrollTo(0, 0);

    let mounted = true;

    async function loadUserAndTrips() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        if (mounted) navigate("/login", { replace: true });
        return;
      }

      const currentUser = session.user;
      if (mounted) {
        setUser(currentUser);
        setLoading(false);
      }

      // جلب طلبات الرحلات الخاصة بالمستخدم من Supabase
      const { data: userTrips, error } = await supabase
        .from("trip_requests")
        .select("*")
        .eq("email", currentUser.email)
        .order("created_at", { ascending: false });

      if (!error && mounted) {
        setTrips(userTrips || []);
      }

      if (mounted) {
        setTripsLoading(false);
      }
    }

    loadUserAndTrips();

    return () => {
      mounted = false;
    };
  }, [navigate]);

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/login", { replace: true });
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="profile-page">
          <div className="profile-container">
            <div className="profile-loading">Loading your profile...</div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const meta = user?.user_metadata || {};
  const fullName =
    meta.full_name || user?.email?.split("@")[0] || "NileWays Voyager";
  const avatarUrl = meta.avatar_url || "";
  const locationText = meta.country_timezone
    ? meta.country_timezone.split("(")[0].trim()
    : "Cairo, Egypt";

  const memberSince = user?.created_at
    ? new Date(user.created_at).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })
    : "2026";

  // فلترة الرحلات حسب التاب المختار (All / Upcoming / Past)
  const today = new Date().toISOString().split("T")[0];
  const filteredTrips = trips.filter((item) => {
    if (activeTab === "upcoming") return item.travel_date >= today;
    if (activeTab === "past") return item.travel_date < today;
    return true;
  });

  const initials = fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <Navbar />

      <main className="profile-page">
        <div className="profile-container">
          {/* Breadcrumb */}
          <nav className="profile-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>My Account</span>
            <span>/</span>
            <strong>Profile</strong>
          </nav>

          {/* 1. User Summary Card */}
          <section className="profile-card profile-header-card">
            <div className="profile-user-info">
              <div className="profile-avatar-wrap">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={fullName}
                    className="profile-avatar-img"
                  />
                ) : (
                  <div className="profile-avatar-fallback">{initials}</div>
                )}
                <span className="profile-avatar-badge" title="Verified Member">
                  <CheckCircle2 size={12} />
                </span>
              </div>

              <div className="profile-user-details">
                <div className="profile-name-row">
                  <h1>{fullName}</h1>
                  <span className="profile-verified-badge">
                    <CheckCircle2 size={12} />
                    Verified Voyager
                  </span>
                </div>

                <p className="profile-email">{user?.email}</p>

                <div className="profile-meta-row">
                  <span>
                    <Calendar size={13} />
                    Member since {memberSince}
                  </span>
                  <span className="profile-dot">•</span>
                  <span>
                    <MapPin size={13} />
                    {locationText}
                  </span>
                </div>
              </div>
            </div>

            <div className="profile-header-actions">
              <Link to="/profile/edit" className="profile-edit-btn">
                <Pencil size={14} />
                <span>Edit Profile</span>
              </Link>

              <button
                type="button"
                className="profile-logout-btn"
                onClick={handleLogout}
                title="Log Out"
              >
                <LogOut size={14} />
                <span>Log Out</span>
              </button>
            </div>
          </section>

          {/* 2. My Trips & Requests Card */}
          <section className="profile-card">
            <div className="profile-section-header">
              <div>
                <h2>My Trips & Requests</h2>
                <p>Track and oversee your bespoke Nile itineraries.</p>
              </div>

              <div className="profile-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "all"}
                  className={`profile-tab ${
                    activeTab === "all" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("all")}
                >
                  All
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "upcoming"}
                  className={`profile-tab ${
                    activeTab === "upcoming" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("upcoming")}
                >
                  Upcoming
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "past"}
                  className={`profile-tab ${
                    activeTab === "past" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("past")}
                >
                  Past
                </button>
              </div>
            </div>

            {tripsLoading ? (
              <div className="profile-empty-box">
                <p>Loading your itineraries...</p>
              </div>
            ) : filteredTrips.length === 0 ? (
              <div className="profile-empty-box">
                <div className="profile-empty-icon">
                  <Compass size={22} />
                </div>

                <h3>No Trips Yet</h3>
                <p>
                  You haven't planned any trips yet. Start exploring and
                  discover your next adventure!
                </p>

                <Link to="/trips" className="profile-gold-btn">
                  Explore Trips
                </Link>
              </div>
            ) : (
              <div className="profile-trips-list">
                {filteredTrips.map((trip) => (
                  <article className="profile-trip-item" key={trip.id}>
                    <div className="profile-trip-main">
                      <div className="profile-trip-top">
                        <h3>{trip.trip_title}</h3>
                        <span
                          className={`profile-trip-status status-${
                            trip.status || "pending"
                          }`}
                        >
                          {trip.status || "Pending"}
                        </span>
                      </div>

                      <div className="profile-trip-meta">
                        <span>
                          <MapPin size={13} />
                          {trip.destination}
                        </span>
                        <span>
                          <Calendar size={13} />
                          {trip.travel_date}
                        </span>
                        <span>
                          <Clock size={13} />
                          {trip.duration_days}{" "}
                          {trip.duration_days === 1 ? "Day" : "Days"}
                        </span>
                        <span>
                          <Users size={13} />
                          {trip.travelers}{" "}
                          {trip.travelers === 1 ? "Traveler" : "Travelers"}
                        </span>
                      </div>
                    </div>

                    <div className="profile-trip-right">
                      <div className="profile-trip-price">
                        <span>ESTIMATED TOTAL</span>
                        <strong>
                          {Number(trip.estimated_total) > 0
                            ? `$${trip.estimated_total}`
                            : "Custom Quote"}
                        </strong>
                      </div>

                      {trip.trip_slug !== "custom-journey" && (
                        <Link
                          to={`/trips/${trip.trip_slug}`}
                          className="profile-trip-link"
                        >
                          View Itinerary
                          <ArrowUpRight size={14} />
                        </Link>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* 3. My Favorites Card */}
          <section className="profile-card">
            <div className="profile-section-header">
              <div>
                <h2>My Favorites</h2>
                <p>Saved destinations, stays, and curated Nile journeys.</p>
              </div>
            </div>

            <div className="profile-favorites-empty">
              <div className="profile-fav-left">
                <div className="profile-fav-icon">
                  <Bookmark size={17} />
                </div>
                <div>
                  <h4>You haven't saved anything yet.</h4>
                  <p>
                    Keep track of your dream sanctuaries and river itineraries.
                  </p>
                </div>
              </div>

              <Link to="/trips" className="profile-fav-link">
                <span>Browse destinations to save your favorites</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Profile;