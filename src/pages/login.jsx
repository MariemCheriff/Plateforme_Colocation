// src/pages/Login.jsx
import { useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import axios from "axios";
import { useCookies } from "react-cookie";

const EASE = [0.22, 1, 0.36, 1];
const fadeUp = (y = 20, d = 0) => ({
  hidden: { opacity: 0, y },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE, delay: d } },
});

/* ----------------------------- Header ----------------------------- */
function Header() {
  const prefersReduced = useReducedMotion();
  const variants = useMemo(
    () => ({
      hidden: { opacity: 0, y: prefersReduced ? 0 : -12 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
    }),
    [prefersReduced]
  );

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={variants}
      className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-black/5"
    >
      <div className="mx-auto max-w-[1200px] h-16 px-4 sm:px-6 lg:px-12 flex items-center justify-between">
        <NavLink to="/" className="inline-flex items-center gap-2">
          <img src="/binomi-logo.svg" alt="Binomi" className="h-9 w-auto object-contain" />
          <span className="sr-only">Accueil</span>
        </NavLink>
        <NavLink
          to="/signup"
          className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 font-semibold text-white bg-brand shadow-brand transition hover:bg-brand-hover hover:shadow-brand-strong"
        >
          Créer un compte
        </NavLink>
      </div>
    </motion.header>
  );
}

/* ------------------------------ Icons ----------------------------- */
function EyeIcon({ open }) {
  return open ? (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M12 5c-5 0-9 4.5-10 7 1 2.5 5 7 10 7s9-4.5 10-7c-1-2.5-5-7-10-7Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"
        fill="currentColor"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M3 3l18 18-1.5 1.5L17 19.5A12.2 12.2 0 0 1 12 20c-5 0-9-4.5-10-7a16.4 16.4 0 0 1 5-6.5L1.5 4.5 3 3Zm7.4 7.4a4 4 0 0 0 5.2 5.2l-5.2-5.2Zm1.6-5.4c5 0 9 4.5 10 7-.47 1.14-1.32 2.47-2.47 3.72l-1.45-1.45C19.36 13.55 20.17 12.33 20.6 12c-1-2.5-5-7-10-7-1.03 0-2.02.16-2.95.46l1.57 1.57A8.6 8.6 0 0 1 12 5Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ------------------------------ Form ------------------------------ */
function LoginForm() {
  const nav = useNavigate();
  const prefersReduced = useReducedMotion();

  // state (match your original integration names)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // cookies (exact same keys & behavior)
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);

  // ui state
  const [showPwd, setShowPwd] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // EXACT SAME BACKEND INTEGRATION AS YOUR ORIGINAL:
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Login attempt with:", email, password);

    try {
      setSubmitting(true);

      const response = await axios.post("http://localhost:3000/login", {
        email,
        password,
      });

      if (response.data.token) {
        setCookie("userId", response.data.userId);
        setCookie("token", response.data.token);
        nav("/dashboard");
        window.location.reload();
      } else {
        alert("Invalid login credentials.");
      }
    } catch (error) {
      if (error.response) {
        console.log(error.response.data);
        console.log(error.response.status);
        console.log(error.response.headers);
        alert("Login failed: " + error.response.data.message);
      } else if (error.request) {
        console.log(error.request);
        alert("No response from the server.");
      } else {
        console.log("Error", error.message);
        alert("Error during the request.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 py-10 sm:py-14 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left: intro */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
          className="flex flex-col justify-center"
        >
          <motion.h1 variants={fadeUp(16, 0)} className="text-3xl sm:text-4xl font-semibold">
            Ravi de vous revoir ✨
          </motion.h1>
          <motion.p variants={fadeUp(16, 0.05)} className="mt-3 text-neutral-700">
            Connectez-vous pour retrouver vos{" "}
            <span className="font-semibold text-brand">filtres détaillés</span>, vos{" "}
            <span className="font-semibold text-brand">matchs</span> et vos{" "}
            <span className="font-semibold text-brand">conversations</span>.
          </motion.p>
          <motion.ul variants={fadeUp(16, 0.1)} className="mt-6 space-y-2 text-neutral-800">
            <li>• Profils vérifiés pour plus de confiance</li>
            <li>• Recherche par budget, localisation et style de vie</li>
            <li>• Swipe &amp; match pour démarrer la discussion</li>
          </motion.ul>
        </motion.div>

        {/* Right: form card */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
          className="rounded-2xl border border-red-100 bg-gradient-to-b from-[#fff6f6] to-white p-6 sm:p-8 shadow-[0_12px_36px_rgba(0,0,0,0.06)]"
        >
          <form onSubmit={handleSubmit} noValidate>
            <motion.div variants={fadeUp(14, 0)}>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-800">
                Adresse email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                className="mt-1 w-full rounded-xl border border-black/10 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-brand/30"
                placeholder="vous@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </motion.div>

            <motion.div variants={fadeUp(14, 0.05)} className="mt-4">
              <label htmlFor="password" className="block text-sm font-medium text-neutral-800">
                Mot de passe
              </label>
              <div className="mt-1 flex items-center rounded-xl border border-black/10 bg-white px-3 focus-within:ring-2 focus-within:ring-brand/30">
                <input
                  id="password"
                  name="password"
                  type={showPwd ? "text" : "password"}
                  autoComplete="current-password"
                  className="w-full px-1 py-3 outline-none rounded-xl"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="ml-2 text-neutral-500 hover:text-neutral-800 p-2 rounded-md"
                  aria-label={showPwd ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                  title={showPwd ? "Masquer" : "Afficher"}
                >
                  <EyeIcon open={showPwd} />
                </button>
              </div>
            </motion.div>

            <motion.button
              variants={fadeUp(14, 0.12)}
              type="submit"
              disabled={submitting}
              className={[
                "mt-6 w-full inline-flex items-center justify-center rounded-xl px-4 py-3 font-semibold text-white transition",
                submitting ? "bg-brand/60 cursor-not-allowed" : "bg-brand shadow-brand hover:bg-brand-hover hover:shadow-brand-strong",
              ].join(" ")}
              whileHover={{ scale: useReducedMotion() ? 1 : submitting ? 1 : 1.01 }}
              whileTap={{ scale: useReducedMotion() ? 1 : submitting ? 1 : 0.99 }}
            >
              {submitting ? "Connexion..." : "Se connecter"}
            </motion.button>

            <motion.div variants={fadeUp(12, 0.16)} className="mt-4 text-center text-sm text-neutral-700">
              Pas de compte ?{" "}
              <NavLink to="/signup" className="font-semibold text-brand hover:text-brand-hover">
                S’inscrire
              </NavLink>
            </motion.div>

            <motion.div variants={fadeUp(12, 0.18)} className="mt-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-black/10" />
              <span className="text-xs text-neutral-500">ou</span>
              <div className="h-px flex-1 bg-black/10" />
            </motion.div>
            <motion.button
              variants={fadeUp(12, 0.2)}
              type="button"
              className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-3 font-semibold text-neutral-800 hover:bg-neutral-50"
              onClick={() => alert("À brancher sur votre OAuth Google")}
            >
              <img src="/google.svg" alt="" className="h-5 w-5" />
              Continuer avec Google
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------- Page ----------------------------- */
export default function Login() {
  return (
    <motion.main
      className="flex flex-col min-h-screen"
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.04 } } }}
    >
      <Header />
      <LoginForm />
      <footer className="mt-auto w-full bg-[rgba(82,82,82,0.02)]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 py-6 text-sm text-neutral-600">
          © {new Date().getFullYear()} Binomi — Tous droits réservés.
        </div>
      </footer>
    </motion.main>
  );
}
