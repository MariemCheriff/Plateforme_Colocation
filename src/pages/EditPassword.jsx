// EditPassword.jsx
import React, { useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import PWDChangeForm from "../components/PWDChangeForm";
import { useCookies } from "react-cookie";
import { motion, AnimatePresence } from "framer-motion";

const EditPassword = () => {
  const [cookies] = useCookies(["user"]);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState({ type: "", message: "" });

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setNotice({ type: "", message: "" });

    if (password !== confirmPassword) {
      setNotice({ type: "error", message: "Les mots de passe ne correspondent pas." });
      alert("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.put(
        "http://localhost:3000/update-password",
        { password },
        { headers: { Authorization: `Bearer ${cookies.token}` } }
      );
      setNotice({ type: "success", message: "Mot de passe mis à jour avec succès." });
      alert("Password updated successfully!");
    } catch (error) {
      console.error("Failed to update password:", error);
      setNotice({ type: "error", message: "Échec de la mise à jour du mot de passe." });
      alert("Failed to update password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handlePasswordChange} className="min-h-screen bg-white">
      {/* Navbar absolute on top */}
      <header className="absolute left-0 top-0 z-10 w-full">
        <Navbar />
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 pt-24 pb-12 sm:px-6 md:grid-cols-12 lg:px-8">
        {/* Sidebar */}
        <aside className="md:col-span-4 lg:col-span-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <Sidebar />
          </div>
        </aside>

        {/* Card */}
        <main className="md:col-span-8 lg:col-span-9">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"
          >
            <h1 className="mb-5 text-xl font-semibold tracking-tight text-slate-900">
              Changer le mot de passe
            </h1>

            <PWDChangeForm
              password={password}
              confirmPassword={confirmPassword}
              setPassword={setPassword}
              setConfirmPassword={setConfirmPassword}
            />

            <AnimatePresence>
              {notice.message && (
                <motion.div
                  key={notice.message}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className={`mt-5 rounded-xl border px-3 py-2 text-sm ${
                    notice.type === "success"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {notice.message}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.98 }}
              whileHover={{ y: -1 }}
              disabled={loading}
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-red-600 px-5 py-4 text-white shadow-md transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:cursor-not-allowed disabled:opacity-70"
            >
              Enregistrer les modifications
            </motion.button>
          </motion.div>
        </main>
      </div>
    </form>
  );
};

export default EditPassword;
