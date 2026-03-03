// Dashboard.jsx
import React, { useState, useEffect } from "react";
import { useCookies } from "react-cookie";
import axios from "axios";
import { SwipeComponent, Navbar, Filter, HouseCard, InfoDisplay } from "../components";
import { motion } from "framer-motion";

const RightsReserved = () => (
  <div className="mt-8 text-center text-sm text-slate-600">2024 © All rights reserved.</div>
);

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [showHouseDetails, setShowHouseDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showUserInfo, setShowUserInfo] = useState(null);
  const [cookies] = useCookies(["userId", "token"]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filters, setFilters] = useState({
    homeStatus: "both",
    gender: "Male",
    budgetMax: 1000,
    ageMax: 25,
    governorate: "Tunis",
    delegation: "Le Bardo",
  });

  useEffect(() => {
    const fetchCurrentUser = async () => {
      // kept as-is from your code (API_URL should exist in your env/config)
      const response = await axios.get(`${API_URL}/user`, {
        headers: { Authorization: `Bearer ${cookies.token}` },
      });
      setUser(response.data);
    };

    if (cookies.userId && cookies.token) {
      fetchFilteredUsers();
    } else {
      setError("Authentication details not found.");
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cookies.userId, cookies.token, filters]);

  const toggleHouseDetails = (userId) => {
    setShowHouseDetails((prev) => (prev === userId ? null : userId));
    setShowUserInfo(null);
  };

  const toggleUserInfo = (userId) => {
    const userData = filteredUsers.find((u) => u.userId === userId);
    setShowUserInfo((prev) => (prev && prev.userId === userId ? null : userData));
    setShowHouseDetails(null);
  };

  const handleApplyFilters = (newFilters) => {
    setFilters((f) => ({ ...f, ...newFilters }));
    getFilteredUsers(); // kept from your original
  };

  const fetchFilteredUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:3000/filtered-users", {
        headers: { Authorization: `Bearer ${cookies.token}` },
        params: filters,
      });
      setFilteredUsers(response.data);
      setCurrentIndex(0);
    } catch (err) {
      setError("Failed to fetch filtered users");
    }
    setLoading(false);
  };

  const handleFilterChange = (event) => {
    const { name, value, type } = event.target;
    setFilters((prev) => ({
      ...prev,
      [name]: type === "range" ? parseInt(value, 10) : value,
    }));
  };

  const handleSwipe = (direction) => {
    const userToMatch = filteredUsers[currentIndex];
    if (!userToMatch) return;

    if (direction === "right") {
      axios
        .put(
          "http://localhost:3000/addmatch",
          { userId: cookies.userId, matchedUserId: userToMatch.userId },
          { headers: { Authorization: `Bearer ${cookies.token}` } }
        )
        .then((res) => console.log("Match successfully updated:", res.data.message))
        .catch((err) => console.error("Error updating matches:", err));
    }

    setFilteredUsers((users) => users.filter((_, i) => i !== currentIndex));
    setCurrentIndex((idx) => (idx >= filteredUsers.length - 1 ? 0 : idx));
  };

  const updateMatches = async (matchedUserId) => {
    try {
      await axios.put("http://localhost:3000/addmatch", {
        userId: user?.userId,
        matchedUserId,
      });
      getFilteredUsers(); // kept from your original
    } catch (error) {
      console.error("Error updating matches:", error);
    }
  };

  const currentUser = filteredUsers[currentIndex];

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-20 w-full bg-white/90 shadow-sm backdrop-blur">
        <Navbar />
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Sidebar / Filters */}
          <aside className="md:col-span-4 lg:col-span-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <Filter
                onApplyFilters={(newFilters) => {
                  setFilters(newFilters);
                  fetchFilteredUsers();
                }}
                filters={filters}
              />
            </div>
          </aside>

          {/* Content */}
          <section className="md:col-span-8 lg:col-span-9">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 140, damping: 18 }}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6"
            >
              {loading && <div className="text-slate-600">Loading...</div>}
              {error && <div className="text-red-600">Error: {error}</div>}

              {!loading && !error && filteredUsers.length === 0 ? (
                <div className="text-slate-600">No users found based on current filters.</div>
              ) : (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {/* Swipe area */}
                  <div className="lg:col-span-7">
                    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                      {currentUser && (
                        <SwipeComponent
                          user={filteredUsers[currentIndex]}
                          onSwipe={handleSwipe}
                          onShowHouseDetails={toggleHouseDetails}
                          onShowUserInfo={toggleUserInfo}
                        />
                      )}
                    </div>
                  </div>

                  {/* Details panel */}
                  <div className="lg:col-span-5">
                    <div className="flex flex-col gap-4">
                      {showHouseDetails && (
                        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                          <HouseCard userId={showHouseDetails} />
                        </div>
                      )}
                      {showUserInfo && (
                        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                          <InfoDisplay userInfo={showUserInfo} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>

            <RightsReserved />
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
