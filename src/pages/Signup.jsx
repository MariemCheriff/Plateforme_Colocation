// src/pages/Signup.jsx
import { useState, useMemo } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCookies } from "react-cookie";
import { motion } from "framer-motion";

/* ---------- motion helpers ---------- */
const EASE = [0.22, 1, 0.36, 1];
const fadeUp = (y = 18, d = 0) => ({
  hidden: { opacity: 0, y },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay: d } },
});

/* ---------- Social / UI bits ---------- */
const FacebookButton = () => (
  <motion.button
    type="button"
    whileTap={{ scale: 0.98 }}
    whileHover={{ y: -1 }}
    className="flex w-full items-center justify-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-2 text-slate-700 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-brand/30"
    onClick={() => alert("À brancher sur votre OAuth Facebook")}
  >
    <img
      src="https://static.xx.fbcdn.net/rsrc.php/yo/r/iRmz9lCMBD2.ico"
      
      className="h-5 w-5"
      loading="lazy"
    />
    <span className="text-sm font-medium">Continuer avec Facebook</span>
  </motion.button>
);

const DividerWithText = ({ text }) => (
  <div className="relative my-5 flex items-center">
    <div className="h-px w-full bg-black/10" />
    <span className="mx-3 whitespace-nowrap text-[11px] uppercase tracking-wider text-neutral-500">
      {text}
    </span>
    <div className="h-px w-full bg-black/10" />
  </div>
);



/* ---------- BIG full-height visual panel ---------- */
const HomesCarousel = () => {
  const images = useMemo(
    () => [
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop",
    ],
    []
  );

  const stripe = [...images, ...images];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-none md:rounded-r-[28px]">
      {/* brand tint */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-white" />
      {/* edge vignettes */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />

      {/* 👇 full-size centering layer */}
      <div className="absolute inset-0 grid place-items-center">
        {/* horizontally scrolling row stays vertically centered */}
        <motion.div
          role="list"
          aria-label="Maisons en vedette"
          className="flex items-center will-change-transform"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 36, ease: "linear", repeat: Infinity }}
        >
          {stripe.map((src, i) => (
            <div key={i} className="mx-4 drop-shadow-2xl">
              <img
                src={src}
                alt={`Maison ${i + 1}`}
                className="
                  h-[48vh] sm:h-[56vh] lg:h-[64vh] xl:h-[72vh]
                  w-[80vw] sm:w-[60vw] md:w-[52vw] lg:w-[44vw] xl:w-[40vw]
                  rounded-3xl object-cover shadow-2xl
                "
                loading="lazy"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

/* ---------- Signup Card (wider, nicer spacing) ---------- */
const SignupCard = ({
  email,
  setEmail,
  password,
  setPassword,
  termsAccepted,
  setTermsAccepted,
  handleSubmit,
  loading,
  error,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 140, damping: 18 }}
      className="w-full max-w-xl rounded-3xl border border-black/10 bg-white p-8 sm:p-10 shadow-2xl"
    >
      <div className="mb-6">
        <h1 className="text-2xl sm:text-[26px] font-semibold text-slate-900">Créer un compte</h1>
        <p className="mt-1 text-sm text-slate-500">Rejoignez-nous en quelques secondes.</p>
      </div>

      <FacebookButton />
      <DividerWithText text="ou" />

      {error ? (
        <div className="mb-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => e.target.value.length <= 120 && setEmail(e.target.value)}
            className="w-full rounded-xl border border-black/10 bg-white px-3 py-3 text-slate-900 placeholder-slate-400 shadow-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30"
            placeholder="vous@exemple.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-700">
            Mot de passe
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              minLength={8}
              required
              value={password}
              onChange={(e) => e.target.value.length <= 64 && setPassword(e.target.value)}
              className="w-full rounded-xl border border-black/10 bg-white px-3 py-3 pr-16 text-slate-900 placeholder-slate-400 shadow-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30"
              placeholder="Au moins 8 caractères"
            />
            <button
              type="button"
              aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
              onClick={() => setShowPassword((v) => !v)}
              className="absolute inset-y-0 right-2 my-auto rounded px-2 text-xs text-slate-500 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand/30"
            >
              {showPassword ? "Masquer" : "Afficher"}
            </button>
          </div>
          <p className="mt-1 text-xs text-slate-500">8+ caractères, idéalement une majuscule et un chiffre.</p>
        </div>

        <label className="flex items-start gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={termsAccepted}
            onChange={(e) => setTermsAccepted(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-black/20 text-brand focus:ring-brand/30"
            required
          />
          <span>
            J’accepte les{" "}
            <a href="/terms" className="underline decoration-slate-400 underline-offset-2 hover:text-slate-800">
              Conditions d’utilisation
            </a>{" "}
            et la{" "}
            <a href="/privacy" className="underline decoration-slate-400 underline-offset-2 hover:text-slate-800">
              Politique de confidentialité
            </a>.
          </span>
        </label>

        <motion.button
          type="submit"
          whileTap={{ scale: 0.98 }}
          whileHover={{ y: -1 }}
          disabled={loading}
          className={[
            "inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-white shadow-md transition focus:outline-none focus:ring-2 focus:ring-brand/30",
            loading ? "bg-brand/60 cursor-not-allowed" : "bg-brand hover:bg-brand-hover",
          ].join(" ")}
        >
          {loading ? "Création du compte..." : "S'inscrire"}
        </motion.button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-600">
        Vous avez déjà un compte ?{" "}
        <NavLink to="/login" className="font-medium text-brand hover:text-brand-hover">
          Se connecter
        </NavLink>
      </p>
    </motion.div>
  );
}

/* ---------- Page (keeps your exact backend integration) ---------- */
export default function Signup() {
  // state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [, setCookie] = useCookies(["userId", "token"]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // EXACT SAME BACKEND INTEGRATION:
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await axios.post("http://localhost:3000/signup", { email, password });
      if (data?.token && data?.userId) {
        setCookie("userId", data.userId, { path: "/" });
        setCookie("token", data.token, { path: "/" });
        navigate("/preferences");
      } else {
        setError("Réponse inattendue du serveur.");
      }
    } catch (err) {
      if (err.response?.data?.message) {
        setError(`Échec de l'inscription : ${err.response.data.message}`);
      } else if (err.request) {
        setError("Pas de réponse du serveur.");
      } else {
        setError("Erreur pendant la requête.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.main
      className="min-h-screen bg-white flex flex-col"
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.04 } } }}
    >
      {/* Header */}
      <motion.header
        variants={fadeUp(0, 0)}
        className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-black/5"
      >
        <div className="mx-auto max-w-[1280px] h-16 px-4 sm:px-6 lg:px-12 flex items-center justify-between">
          <NavLink to="/" className="inline-flex items-center gap-2">
            <img src="/binomi-logo.svg" alt="Binomi" className="h-9 w-auto object-contain" />
            <span className="sr-only">Accueil</span>
          </NavLink>
          <NavLink
            to="/login"
            className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 font-semibold border border-brand text-brand bg-white hover:bg-neutral-100"
          >
            Se connecter
          </NavLink>
        </div>
      </motion.header>

      {/* Content: full-height split */}
      <div className="mx-auto w-full max-w-[1280px] grid grid-cols-1 md:grid-cols-12 gap-0 flex-1">
        {/* Left visual (sticky, BIG) */}
        <aside className="relative hidden md:block md:col-span-6">
          <div className="sticky top-6 h-[calc(100vh-4rem)]">
            <HomesCarousel />
          </div>
        </aside>

        {/* Right form (centered) */}
        <section className="md:col-span-6 flex flex-col">
          <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-12 py-10">
            <div className="w-full">
              <div className="mb-6">
                <h1 className="text-xl font-semibold">
                  Rejoignez <span className="text-brand">Binomi</span>
                </h1>
                <p className="mt-1 text-neutral-700">
                  Filtres détaillés, profils vérifiés, swipe &amp; match — trouvez votre coloc idéal.
                </p>
              </div>

              <SignupCard
                email={email}
                setEmail={setEmail}
                password={password}
                setPassword={setPassword}
                termsAccepted={termsAccepted}
                setTermsAccepted={setTermsAccepted}
                handleSubmit={handleSubmit}
                loading={loading}
                error={error}
              />
            </div>
          </div>
        </section>
      </div>

      {/* Footer mini */}
      <footer className="w-full bg-[rgba(82,82,82,0.02)]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12 py-6 text-sm text-neutral-600">
          © {new Date().getFullYear()} Binomi — Tous droits réservés.
        </div>
      </footer>
    </motion.main>
  );
}
