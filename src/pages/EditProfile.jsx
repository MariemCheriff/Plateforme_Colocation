// EditProfile.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import FormFrame from "../components/FormFrame";
import { motion, AnimatePresence } from "framer-motion";

const EditProfile = () => {
  const navigate = useNavigate();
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
  const [bio, setBio] = useState("");

  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState({ type: "", message: "" });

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
    formData.append("bio", bio);

    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${cookies.token}`,
      },
    };

    try {
      const response = await axios.put("http://localhost:3000/preferences", formData, config);
      if (response.data.success) {
        setNotice({ type: "success", message: "Profil mis à jour." });
        navigate("/dashboard");
      } else {
        console.log("user Profile Updated ");
      }
    } catch (error) {
      console.error("Update failed:", error);
      setNotice({ type: "error", message: "Échec de la mise à jour. Réessayez." });
      alert("Failed to update profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar absolute on top */}
      <header className="absolute left-0 top-0 z-10 w-full">
        <Navbar />
      </header>

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 pt-24 pb-12 sm:px-6 md:grid-cols-12 lg:px-8">
        {/* Sidebar */}
        <aside className="md:col-span-4 lg:col-span-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <Sidebar />
          </div>
        </aside>

        {/* Form card */}
        <section className="md:col-span-8 lg:col-span-9">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"
          >
            <h1 className="mb-5 text-xl font-semibold tracking-tight text-slate-900">
              Modifier le profil
            </h1>

            <FormFrame
              name={name} setName={setName}
              lastname={lastname} setLastname={setLastname}
              phonenb={phonenb} setPhonenb={setPhonenb}
              birthdate={birthdate} setBirthdate={setBirthdate}
              gender={gender} setGender={setGender}
              pfp1={pfp1} setPfp1={setPfp1}
              governorate={governorate} setGovernorate={setGovernorate}
              delegation={delegation} setDelegation={setDelegation}
              occupation={occupation} setOccupation={setOccupation}
              budget={budget} setBudget={setBudget}
              bio={bio} setBio={setBio}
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
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-red-600 px-5 py-3 text-white shadow-md transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:cursor-not-allowed disabled:opacity-70"
            >
              Enregistrer les modifications
            </motion.button>
          </motion.form>
        </section>
      </main>
    </div>
  );
};

export default EditProfile;
