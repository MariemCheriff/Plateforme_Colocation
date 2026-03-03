// ProfilePreferences.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import PreferencesElements from "../components/PreferencesElements";
import { motion, AnimatePresence } from "framer-motion";

const ProfilePreferences = () => {
  const navigate = useNavigate();
  const [cookies] = useCookies(["token"]);
  const [preferences, setPreferences] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState({ type: "", message: "" });

  const handleSubmit = async () => {
    setLoading(true);
    setNotice({ type: "", message: "" });

    const formData = new FormData();
    preferences.forEach((pref) => formData.append("preferences", pref));

    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${cookies.token}`,
      },
    };

    try {
      const { data } = await axios.put("http://localhost:3000/preferences", formData, config);

      if (data?.message === "Preferences updated successfully") {
        setNotice({ type: "success", message: "Préférences enregistrées." });
        navigate("/dashboard");
      } else {
        setNotice({ type: "error", message: "Échec de la mise à jour des préférences." });
      }
    } catch (error) {
      console.error("Update failed:", error);
      setNotice({ type: "error", message: "Impossible d’enregistrer. Réessayez." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top navbar (sticky) */}
      <header className="sticky top-0 z-30 bg-white/90 shadow-sm backdrop-blur">
        <div className="mx-auto max-w-7xl px-4">
          <Navbar />
        </div>
      </header>

      {/* Content layout */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-6 md:grid-cols-12">
        {/* Sidebar (collapsible on small screens) */}
        <aside className="md:col-span-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <Sidebar />
          </div>
        </aside>

        {/* Main content */}
        <main className="md:col-span-9">
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6"
          >
            <div className="mb-5 flex items-center justify-between">
              <h1 className="text-xl font-semibold tracking-tight text-slate-900">
                Tes préférences
              </h1>
            </div>

            <div className="mb-6">
              {/* Your preferences UI */}
              <PreferencesElements
                preferences={preferences}
                setPreferences={setPreferences}
              />
            </div>

            {/* Notices */}
            <AnimatePresence mode="popLayout">
              {notice.message && (
                <motion.div
                  key={notice.message}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className={`mb-4 rounded-xl border px-3 py-2 text-sm ${
                    notice.type === "success"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {notice.message}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Save button */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              whileHover={{ y: -1 }}
              onClick={handleSubmit}
              disabled={loading}
              className="inline-flex items-center rounded-xl bg-red-600 px-4 py-2 text-white shadow-md transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Enregistrement..." : "Enregistrer les modifications"}
            </motion.button>
          </motion.section>
        </main>
      </div>
    </div>
  );
};

export default ProfilePreferences;
