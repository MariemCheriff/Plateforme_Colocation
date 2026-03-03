// Contact.jsx
import React from "react";
import axios from "axios";
import BinomiContactInfo from "../components/BinomiContactInfo";
import BinomiSocial from "../components/BinomiSocial";
import ContactForm from "../components/ContactForm";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

const Contact = () => {
  const handleFormSubmit = async (formData) => {
    try {
      await axios.post("http://localhost:3000/send-email", formData);
      alert("Email sent successfully!");
    } catch (error) {
      console.error("Failed to send email:", error);
      alert("Failed to send email.");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar absolute on top to match your app */}
      <header className="absolute left-0 top-0 z-10 w-full">
        <Navbar />
      </header>

      <main className="mx-auto max-w-7xl px-5 pt-24 pb-10 sm:px-8 md:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 140, damping: 18 }}
          className="mb-8 text-center text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"
        >
          Contactez-nous
        </motion.h2>

        <section className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Left: Info + Social */}
          <motion.aside
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 18, delay: 0.05 }}
            className="md:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="space-y-6">
                <BinomiContactInfo />
                <BinomiSocial />
              </div>
            </div>
          </motion.aside>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 18, delay: 0.1 }}
            className="md:col-span-7"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <ContactForm onSubmit={handleFormSubmit} />
              {/* If your ContactForm needs a submit button outside, example: */}
              {/* <button className="mt-4 rounded-xl bg-red-600 px-5 py-2 text-white hover:bg-red-700 focus:ring-2 focus:ring-red-500">Envoyer</button> */}
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
};

export default Contact;
