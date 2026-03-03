// Preferences.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";

import FormFrame from "../components/FormFrame";
import PreferencesElements from "../components/PreferencesElements";
import { motion, AnimatePresence } from "framer-motion";

const Preferences = () => {
  const navigate = useNavigate();

  // Use the token cookie for Authorization (matches your signup flow)
  const [cookies] = useCookies(["token"]);

  const [name, setName] = useState("");
  const [lastname, setLastname] = useState("");
  const [phonenb, setPhonenb] = useState("");
  const [birthdate, setBirthdate] = useState(null);
  const [gender, setGender] = useState("");
  const [pfp1, setPfp1] = useState(null);
  const [governorate, setGovernorate] = useState("");
  const [delegation, setDelegation] = useState("");
  const [occupation, setOccupation] = useState("");
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const [bio, setBio] = useState("");
  const [preferences, setPreferences] = useState([]);

  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState({ type: "", message: "" });

  const handleFileChange = (e) => setPfp1(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setNotice({ type: "", message: "" });

    const formData = new FormData();
    formData.append("name", name);
    formData.append("lastname", lastname);
    formData.append("phonenb", phonenb);
    if (birthdate) formData.append("birthdate", birthdate);
    formData.append("gender", gender);
    if (pfp1) formData.append("pfp1", pfp1);
    formData.append("governorate", governorate);
    formData.append("delegation", delegation);
    formData.append("occupation", occupation);
    formData.append("budget", budget);
    formData.append("location", location);
    formData.append("bio", bio);
    preferences.forEach((pref) => formData.append("preferences", pref));

    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${cookies.token}`,
      },
    };

    try {
      const response = await axios.put("http://localhost:3000/preferences", formData, config);
      if (response.data.message === "Preferences updated successfully") {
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
    <form onSubmit={handleSubmit} className="min-h-screen w-screen bg-white overflow-x-hidden">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col items-center gap-12 px-5 py-24 text-red-600 sm:px-8 md:px-12">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 140, damping: 18 }}
          className="w-full"
        >
          <h1 className="text-center text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Parlez nous de vous
          </h1>
        </motion.div>

        {/* Content */}
        <section className="flex w-full flex-col gap-8">
          {/* FormFrame block (your existing component) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 18, delay: 0.05 }}
            className="w-full"
          >
            <FormFrame
              name={name}
              setName={setName}
              lastname={lastname}
              setLastname={setLastname}
              phonenb={phonenb}
              setPhonenb={setPhonenb}
              birthdate={birthdate}
              setBirthdate={setBirthdate}
              gender={gender}
              setGender={setGender}
              pfp1={pfp1}
              setPfp1={setPfp1}
              handleFileChange={handleFileChange}
              governorate={governorate}
              setGovernorate={setGovernorate}
              delegation={delegation}
              setDelegation={setDelegation}
              occupation={occupation}
              setOccupation={setOccupation}
              budget={budget}
              setBudget={setBudget}
              bio={bio}
              setBio={setBio}
              // ^ keeps your props flow intact
            />
          </motion.div>

          {/* Preferences heading */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 18, delay: 0.1 }}
            className="w-full"
          >
            <h2 className="text-center text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Préférences
            </h2>
          </motion.div>

          {/* Preferences list + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 18, delay: 0.15 }}
            className="mx-auto w-full max-w-4xl"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <PreferencesElements
                preferences={preferences}
                setPreferences={setPreferences}
              />
            </div>

            {/* Notice */}
            <AnimatePresence mode="popLayout">
              {notice.message && (
                <motion.div
                  key={notice.message}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className={`mt-4 rounded-xl border px-3 py-2 text-sm ${
                    notice.type === "success"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {notice.message}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit */}
            <motion.button
              type="submit"
              whileTap={{ scale: 0.98 }}
              whileHover={{ y: -1 }}
              disabled={loading}
              className="mt-5 inline-flex w-full items-center justify-center rounded-3xl bg-red-600 px-5 py-4 text-lg font-medium text-white shadow-md transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Envoi..." : "Commenceons !"}
            </motion.button>
          </motion.div>
        </section>
      </div>
    </form>
  );
};

export default Preferences;
