// AddRoom.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import Navbar from "../components/Navbar";
import { motion, AnimatePresence } from "framer-motion";

function AddRoom() {
  const [homeDetails, setHomeDetails] = useState({
    roomsNumber: "",
    rent: "",
    typelog: "",
    colocs: "",
    governorate: "",
    delegation: "",
    meuble: "",
    description: "",
  });
  const [delegations, setDelegations] = useState([]);
  const [cookies] = useCookies(["token", "userId"]);
  const navigate = useNavigate();
  const [homeImages, setHomeImages] = useState([]);
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState({ type: "", message: "" });

  const governorates = {
    Ariana: ["Ariana", "Ettadhamen", "Kalaat El Andalous", "Mnihla", "Raoued", "Sidi Thabet", "Soukra"],
    Beja: ["Amdoun", "Beja", "Goubellat", "Majaz al Bab", "Nefza", "Teboursouk", "Testour", "Thibar"],
    "Ben Arous": ["Ben Arous", "Bou Mhel el-Bassatine", "El Mourouj", "Ezzahra", "Fouchana", "Hammam Chott", "Hammam Lif", "Mohamedia", "Medina Jedida", "Megrine", "Mornag", "Rades"],
    Bizerte: ["Bizerte", "Djoumime", "El Alia", "Ghar El Melh", "Ghezala", "Mateur", "Menzel Bourguiba", "Menzel Jemil", "Ras Jebel", "Sejenane", "Tinja", "Utica", "Zarzouna"],
    Gabès: ["Gabes", "Ghannouch", "Hamma", "Mareth", "Matmata", "Menzel Habib", "Metouia"],
    Gafsa: ["Belkhir", "Gafsa", "Guetar", "Ksar", "Mdhila", "Metlaoui", "Oum Larais", "Redeyef", "Sened", "Sidi Aich"],
    Jendouba: ["Ain Draham", "Bilta|Balta", "Bou Salem", "Fernana", "Ghardimaou", "Jendouba", "Oued Melliz", "Tabarka"],
    Kairouan: ["Alaâ", "Bouhajla", "Chebika", "Echrarda", "Haffouz", "Hajeb El Ayoun", "Kairouan", "Nasrallah", "Oueslatia", "Sbikha"],
    Kasserine: ["Ayoun", "Ezzouhour", "Feriana", "Foussana", "Hassi El Ferid", "Hidra", "Jedelienne", "Kasserine", "Magel Bel Abbes", "Sbeitla", "Sbiba", "Thala"],
    Kebili: ["Douz North", "Douz South", "Faouar", "Kebili North", "Kebili South", "Souk El Ahed"],
    Kef: ["Dahmani", "Es Sers", "Jerissa", "Kalaa Khasbat", "Kalaat Senane", "Kef East", "Kef West", "Ksour", "Nebeur", "Sakiet Sidi Youssef", "Tajerouine", "Touiref"],
    Mahdia: ["Boumerdes", "Chebba", "Chorbane", "El Djem", "Hbira", "Ksour Essef", "Mahdia", "Melloulech", "Ouled Chamekh", "Sidi Alouane", "Souassi"],
    Manouba: ["Borj El Amri", "Douar Hicher", "El Battan", "Jedaida", "Manouba", "Mornaguia", "Oued Ellil", "Tebourba"],
    Medenine: ["Ben Gardane", "Beni Khedache", "Djerba Ajim", "Djerba Midoun", "Djerba Houmt Souk", "Medenine North", "Medenine South", "Sidi Makhlouf", "Zarzis"],
    Monastir: ["Bekalta", "Bembla", "Beni Hassen", "Jammel", "Ksar Hellal", "Ksibet El Mediouni", "Moknine", "Monastir", "Ouerdanine", "Sahline", "Sayada-Lamta-Bou Hjar", "Teboulba", "Zeramdine"],
    Nabeul: ["Beni Khalled", "Beni Khiar", "Bou Argoub", "Dar Chaabane El Fehri", "El Mida", "Grombalia", "Hammam Ghezaz", "Hammamet", "Haouaria", "Kelibia", "Korba", "Menzel Bouzelfa", "Menzel Temime", "Nabeul", "Soliman", "Takelsa"],
    Sfax: ["Agareb", "Bir Ali Ben Khelifa", "El Amra", "El Ghraiba", "Hencha", "Jebeniana", "Kerkennah", "Mahres", "Menzel Chaker", "Sakiet Eddaier", "Sakiet Ezzit", "Sfax Medina", "Sfax West", "Sfax South", "Skhira", "Thyna"],
    "Sidi Bouzid": ["Bir El Hfay", "Jelma", "Mazzouna", "Meknassi", "Menzel Bouzaiene", "Ouled Haffouz", "Regueb", "Sabalat Ouled Asker", "Sidi Ali Ben Aoun", "Sidi Bouzid East", "Sidi Bouzid West", "Souk Jedid"],
    Siliana: ["Bargou", "Bouarada", "El Aroussa", "El Krib", "Gaafour", "Kesra", "Makthar", "Rouhia", "Sidi Bourouis", "Siliana North", "Siliana South"],
    Sousse: ["Akouda", "Bouficha", "Enfidha", "Hammam Sousse", "Hergla", "Kalaa Kebira", "Kalaa Sghira", "Kondar", "M'Saken", "Sidi Bou Ali", "Sidi El Heni", "Sousse Jaouhara", "Sousse Medina", "Sousse Riadh", "Sousse Sidi Abdelhamid", "Zaouiet Ksibet Thrayet"],
    Tataouine: ["Bir Lahmar", "Dhiba", "Ghomrassen", "Remada", "Samar", "Tataouine"],
    Tozeur: ["Degueche", "Hazoua", "Nefta", "Tameghza", "Tozeur"],
    Tunis: ["Bab Bhar", "Bab Souika", "Carthage", "El Khadra City", "Djebel Djelloud", "El Haraïria", "El Kabaria", "El Menzah", "El Omrane", "El Omrane Supérieur", "El Ouardia", "Ettahrir", "Ezzouhour", "La Goulette", "La Marsa", "Le Bardo", "Le Kram", "Medina", "Sidi El Béchir", "Sidi Hassine", "Sijoumi"],
    Zaghouan: ["Bir Mchergua", "Fahs", "Nadhour", "Saouaf", "Zaghouan", "Zriba"],
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setHomeDetails((prevDetails) => ({ ...prevDetails, [name]: value }));
    if (name === "governorate") setDelegations(governorates[value] || []);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setHomeImages([file]);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreviewUrl(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setNotice({ type: "", message: "" });

    const formData = new FormData();
    if (homeImages[0]) formData.append("homepic1", homeImages[0]);
    Object.keys(homeDetails).forEach((key) => formData.append(key, homeDetails[key]));

    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${cookies.token}`,
      },
    };

    try {
      const response = await axios.post("http://localhost:3000/add-home", formData, config);
      alert("Home added successfully!");
      setNotice({ type: "success", message: "Annonce ajoutée avec succès." });
      navigate("/dashboard");
    } catch (error) {
      console.error("Failed to add home:", error);
      alert("Failed to add home. Please check console for details.");
      setNotice({ type: "error", message: "Échec de l’ajout de l’annonce." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-screen overflow-x-hidden bg-white">
      <header className="sticky top-0 z-20 w-full bg-white/90 shadow-sm backdrop-blur">
        <Navbar />
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 140, damping: 18 }}
          className="space-y-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"
        >
          {/* Title */}
          <div className="text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
              Vous recherchez un(e) <span className="text-red-600">colocataire</span> ? 🧐
            </h2>
          </div>

          {/* Adresse */}
          <section>
            <h3 className="mb-3 text-base font-semibold text-slate-800">Adresse</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">Gouvernorat</label>
                <select
                  className="h-12 rounded-xl border border-slate-300 px-3 text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-500"
                  name="governorate"
                  onChange={handleChange}
                  value={homeDetails.governorate}
                >
                  <option value="">Select a governorate</option>
                  {Object.keys(governorates).map((gov) => (
                    <option key={gov} value={gov}>
                      {gov}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">Délégation</label>
                <select
                  className="h-12 rounded-xl border border-slate-300 px-3 text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-500"
                  name="delegation"
                  onChange={handleChange}
                  value={homeDetails.delegation}
                >
                  <option value="">Select a delegation</option>
                  {delegations.map((del) => (
                    <option key={del} value={del}>
                      {del}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Logement & Colocs */}
          <section>
            <h3 className="mb-3 text-base font-semibold text-slate-800">Logement & Colocs</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">Type de logement</label>
                <select
                  className="h-12 rounded-xl border border-slate-300 px-3 text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-500"
                  name="typelog"
                  onChange={handleChange}
                  value={homeDetails.typelog}
                >
                  <option value="maison">Maison</option>
                  <option value="appartement">Appartement</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">Nombre de pièces</label>
                <select
                  className="h-12 rounded-xl border border-slate-300 px-3 text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-500"
                  name="roomsNumber"
                  onChange={handleChange}
                  value={homeDetails.roomsNumber}
                >
                  <option value="1">1</option><option value="2">2</option>
                  <option value="3">3</option><option value="4">4</option>
                  <option value="5">5+</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">Nombre de coloc(s)</label>
                <select
                  className="h-12 rounded-xl border border-slate-300 px-3 text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-500"
                  name="colocs"
                  onChange={handleChange}
                  value={homeDetails.colocs}
                >
                  <option value="1">1</option><option value="2">2</option>
                  <option value="3">3</option><option value="4">4</option>
                  <option value="5">5+</option>
                </select>
              </div>
            </div>
          </section>

          {/* Chambre & Paiement */}
          <section>
            <h3 className="mb-3 text-base font-semibold text-slate-800">Chambre & Paiement</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-sm font-medium text-slate-700">Loyer</label>
                <input
                  type="text"
                  name="rent"
                  onChange={handleChange}
                  value={homeDetails.rent}
                  className="h-12 rounded-xl border border-slate-300 px-3 text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">Meublé</label>
                <select
                  className="h-12 rounded-xl border border-slate-300 px-3 text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-500"
                  name="meuble"
                  onChange={handleChange}
                  value={homeDetails.meuble}
                >
                  <option value="oui">Oui</option>
                  <option value="non">Non</option>
                </select>
              </div>
            </div>
          </section>

          {/* Description */}
          <section>
            <h3 className="mb-3 text-base font-semibold text-slate-800">Description</h3>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">À propos</label>
              <textarea
                name="description"
                onChange={handleChange}
                value={homeDetails.description}
                rows={6}
                className="w-full resize-y rounded-xl border border-slate-300 p-3 text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-500"
              />
            </div>
          </section>

          {/* Photos */}
          <section>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-800">Photos</h3>
            <p className="text-sm text-slate-600">
              Les annonces avec photos sont en moyenne sept fois plus consultées (1200x900 – 2MB max).
            </p>

            <div className="mt-4">
              <label
                htmlFor="homepic1"
                className="flex cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-slate-300 bg-red-600 px-5 py-4 text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <img src="/svg.svg" alt="" className="h-6 w-6" />
                <span className="text-base font-semibold">Télécharger des photos</span>
              </label>
              <input
                type="file"
                name="homepic1"
                id="homepic1"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {imagePreviewUrl && (
              <div className="mt-4">
                <img
                  src={imagePreviewUrl}
                  alt="Uploaded Preview"
                  className="h-28 w-28 rounded-xl object-cover"
                />
              </div>
            )}
          </section>

          <AnimatePresence>
            {notice.message && (
              <motion.div
                key={notice.message}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className={`rounded-xl border px-3 py-2 text-sm ${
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
            className="inline-flex w-full items-center justify-center rounded-xl bg-red-600 px-5 py-4 text-white shadow-md transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Envoi..." : "Mis à Jour Annonce"}
          </motion.button>

          <p className="text-center text-sm text-slate-600">
            Optez pour son activation lors de votre quête de colocs parfaitement compatibles, ou
            désactivez-la dès qu'elle n'est plus requise. Flexibilité totale sur notre plateforme.
          </p>
        </motion.form>
      </main>
    </div>
  );
}

export default AddRoom;
