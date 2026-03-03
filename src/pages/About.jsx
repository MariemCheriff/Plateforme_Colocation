// src/pages/About.jsx
import { useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];
const fadeUp = (y = 20, d = 0) => ({
  hidden: { opacity: 0, y },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE, delay: d } },
});

/* ----------------------------- Header ----------------------------- */
function Header() {
  const nav = useNavigate();
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);

  const variants = useMemo(
    () => ({
      hidden: { opacity: 0, y: prefersReduced ? 0 : -12 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
    }),
    [prefersReduced]
  );

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={variants}
      className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-black/5"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <img src="/binomi-logo.svg" alt="Binomi" className="h-10 w-auto object-contain" />
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex">
          <ul className="flex items-center gap-8">
            <li>
              <NavLink to="/" className="nav-link">Accueil</NavLink>
            </li>
            <li>
              <NavLink to="/about" className="nav-link text-brand">A&nbsp;propos</NavLink>
            </li>
          </ul>
        </nav>

        {/* CTA + burger */}
        <div className="flex items-center gap-3">
          <NavLink
            to="/signup"
            className="hidden sm:inline-flex items-center justify-center rounded-xl px-4 py-2.5 font-semibold text-white bg-brand shadow-brand transition hover:bg-brand-hover hover:shadow-brand-strong"
          >
            Créer un compte
          </NavLink>
          <button
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg border border-black/10"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span>☰</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={open ? "open" : "closed"}
        variants={{
          open: { height: "auto", opacity: 1, transition: { duration: 0.25 } },
          closed: { height: 0, opacity: 0, transition: { duration: 0.2 } },
        }}
        className="md:hidden overflow-hidden border-t border-black/5"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 py-3 flex flex-col gap-3">
          <NavLink to="/" className="nav-link" onClick={() => setOpen(false)}>Accueil</NavLink>
          <NavLink to="/about" className="nav-link text-brand" onClick={() => setOpen(false)}>A&nbsp;propos</NavLink>
          <NavLink
            to="/signup"
            onClick={() => setOpen(false)}
            className="mt-1 inline-flex items-center justify-center rounded-xl px-4 py-2.5 font-semibold text-white bg-brand shadow-brand transition hover:bg-brand-hover hover:shadow-brand-strong"
          >
            Créer un compte
          </NavLink>
        </div>
      </motion.div>
    </motion.header>
  );
}

/* ------------------------------ Hero ------------------------------ */
function HeroAbout() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 pt-12 sm:pt-14 lg:pt-16 pb-8">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
        className="grid grid-cols-12 gap-8 items-center"
      >
        <motion.div variants={fadeUp(16, 0)} className="col-span-12 lg:col-span-7">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
            À propos de <span className="text-brand">Binomi</span>
          </h1>
          <p className="mt-4 text-lg text-neutral-700">
            Nous aidons les étudiants et jeunes actifs à trouver le bon colocataire — plus vite, sans stress, et avec des outils pensés pour la compatibilité.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-red-50 text-red-700 px-3 py-1 text-sm font-semibold">
              ✅ Profils vérifiés
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 text-sky-700 px-3 py-1 text-sm font-semibold">
              🔎 Filtres détaillés
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 text-amber-800 px-3 py-1 text-sm font-semibold">
              💬 Swipe &amp; match
            </span>
          </div>
        </motion.div>

        <motion.div variants={fadeUp(16, 0.05)} className="col-span-12 lg:col-span-5">
          <div className="relative">
            <img
              src="/phoneimg@2x.png"
              alt="Aperçu de l'app Binomi"
              className="w-full max-w-[500px] rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] object-cover mx-auto"
              loading="lazy"
            />
            <img
              src="/binomi-logo-1@2x.png"
              alt=""
              className="absolute -bottom-4 -right-4 h-14 w-14 rounded-xl bg-white p-2 shadow-brand"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* --------------------------- Mission/Vision ----------------------- */
function MissionVision() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 py-10 sm:py-14 lg:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp(14, 0)}
          className="rounded-2xl border border-red-100 bg-gradient-to-b from-[#fff6f6] to-white p-6 sm:p-8"
        >
          <h3 className="text-2xl font-bold text-[#b00000]">Notre mission</h3>
          <p className="mt-3 text-neutral-700">
            Faciliter la colocation en mettant en avant la compatibilité humaine. Nous voulons que la recherche d’un coloc soit aussi simple que d’envoyer un message.
          </p>
          <ul className="mt-5 space-y-2 text-neutral-800">
            <li>• Réduire le stress de la recherche</li>
            <li>• Augmenter la fiabilité via des profils complets</li>
            <li>• Offrir des filtres pertinents &amp; des matchs de qualité</li>
          </ul>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp(14, 0.05)}
          className="rounded-2xl border border-sky-100 bg-gradient-to-b from-[#f0f7ff] to-white p-6 sm:p-8"
        >
          <h3 className="text-2xl font-bold text-sky-800">Notre vision</h3>
          <p className="mt-3 text-neutral-700">
            Devenir la plateforme de référence pour créer des colocations harmonieuses — où le mode de vie compte autant que l’adresse.
          </p>
          <ul className="mt-5 space-y-2 text-neutral-800">
            <li>• Transparence et sécurité</li>
            <li>• Communauté bienveillante</li>
            <li>• Expérience mobile fluide</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

/* ----------------------------- Process ---------------------------- */
function Process() {
  const steps = [
    {
      k: 1,
      title: "Créez votre profil",
      desc: "Ajoutez vos préférences, budget, rythme de vie et centres d’intérêt.",
      tone: "from-red-50 to-white border-red-100",
      badge: "Étape 1",
    },
    {
      k: 2,
      title: "Filtrez & découvrez",
      desc: "Trouvez des profils compatibles grâce à nos filtres détaillés.",
      tone: "from-sky-50 to-white border-sky-100",
      badge: "Étape 2",
    },
    {
      k: 3,
      title: "Swipe & match",
      desc: "Aimez les profils qui vous correspondent, on vous met en relation.",
      tone: "from-amber-50 to-white border-amber-100",
      badge: "Étape 3",
    },
    {
      k: 4,
      title: "Discutez & emménagez",
      desc: "Chattez, planifiez une visite, et lancez votre nouvelle colocation.",
      tone: "from-emerald-50 to-white border-emerald-100",
      badge: "Étape 4",
    },
  ];

  return (
    <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 pb-6 sm:pb-10 lg:pb-12">
      <h2 className="text-2xl sm:text-3xl font-bold">Comment ça marche</h2>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {steps.map((s, idx) => (
          <motion.div
            key={s.k}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp(16, idx * 0.05)}
            className={`rounded-2xl border ${s.tone} bg-gradient-to-b p-5`}
          >
            <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold bg-black/5">
              {s.badge}
            </span>
            <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-neutral-700">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------- Values ----------------------------- */
function Values() {
  const items = [
    { title: "Confiance", desc: "Profils vérifiés et informations utiles pour décider sereinement.", color: "text-[#b00000]" },
    { title: "Simplicité", desc: "Une interface claire, des actions rapides, des résultats pertinents.", color: "text-sky-700" },
    { title: "Respect", desc: "Règles de communauté et signalements pour un cadre bienveillant.", color: "text-amber-800" },
    { title: "Sécurité", desc: "Protection des données et options de confidentialité.", color: "text-emerald-700" },
  ];

  return (
    <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 py-10 sm:py-14 lg:py-16">
      <h2 className="text-2xl sm:text-3xl font-bold">Nos valeurs</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {items.map((v, i) => (
          <motion.div
            key={v.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp(14, i * 0.04)}
            className="rounded-2xl border border-black/5 bg-white p-6"
          >
            <h3 className={`text-lg font-semibold ${v.color}`}>{v.title}</h3>
            <p className="mt-2 text-neutral-700">{v.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------- Stats ------------------------------ */
function Stats() {
  const stats = [
    { k: "95%", label: "des utilisateurs trouvent un match en 2 semaines" },
    { k: "10k+", label: "profils actifs vérifiés" },
    { k: "4.8/5", label: "satisfaction moyenne" },
  ];

  return (
    <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 py-10 sm:py-12">
      <div className="rounded-2xl border border-red-100 bg-gradient-to-r from-[#fff6f6] to-white p-6 sm:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {stats.map((s, i) => (
            <motion.div
              key={s.k}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp(12, i * 0.05)}
            >
              <div className="text-3xl font-extrabold text-brand">{s.k}</div>
              <div className="mt-1 text-neutral-700">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------- Testimonials -------------------------- */
function Testimonials() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 py-10 sm:py-14 lg:py-16">
      <h2 className="text-2xl sm:text-3xl font-bold">Ils en parlent</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.blockquote
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp(14, 0)}
          className="rounded-2xl border border-black/5 bg-white p-6"
        >
          <div className="flex items-center gap-3">
            <img src="/image-mariem@2x.png" alt="" className="h-12 w-12 rounded-full object-cover" />
            <div>
              <div className="font-semibold">Mariem</div>
              <div className="text-sm text-neutral-500">Étudiante</div>
            </div>
          </div>
          <p className="mt-3 text-neutral-700">
            “J’ai trouvé une coloc compatible en moins d’une semaine. Les filtres sont hyper utiles !”
          </p>
        </motion.blockquote>

        <motion.blockquote
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp(14, 0.05)}
          className="rounded-2xl border border-black/5 bg-white p-6"
        >
          <div className="flex items-center gap-3">
            <img src="/hachicha-photo@2x.png" alt="" className="h-12 w-12 rounded-full object-cover" />
            <div>
              <div className="font-semibold">Mohamed</div>
              <div className="text-sm text-neutral-500">Jeune actif</div>
            </div>
          </div>
          <p className="mt-3 text-neutral-700">
            “Le match et la messagerie rendent le premier contact super simple. Je recommande.”
          </p>
        </motion.blockquote>
      </div>
    </section>
  );
}

/* ------------------------------- FAQ ------------------------------ */
function FAQ() {
  const items = [
    {
      q: "Binomi est-il gratuit ?",
      a: "L’inscription et la recherche sont gratuites. Des options premium pourront être proposées pour booster la visibilité.",
    },
    {
      q: "Comment sont gérés les profils vérifiés ?",
      a: "Nous ajoutons des badges via des signaux de confiance (mail, téléphone, historique) et des contrôles manuels.",
    },
    {
      q: "Puis-je publier une chambre disponible ?",
      a: "Oui, ajoutez votre chambre et précisez les critères de vie. Les candidats peuvent vous contacter directement.",
    },
    {
      q: "La sécurité des données est-elle assurée ?",
      a: "Oui, nous suivons les bonnes pratiques de protection des données et offrons des réglages de confidentialité.",
    },
  ];

  return (
    <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 pb-12 sm:pb-16">
      <h2 className="text-2xl sm:text-3xl font-bold">Questions fréquentes</h2>
      <div className="mt-6 divide-y divide-black/5 rounded-2xl border border-black/5 bg-white">
        {items.map((f, i) => (
          <motion.details
            key={f.q}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE, delay: i * 0.02 } }}
            viewport={{ once: true, amount: 0.2 }}
            className="group p-5"
          >
            <summary className="cursor-pointer list-none font-semibold flex items-center justify-between">
              {f.q}
              <span className="ml-4 text-brand group-open:rotate-45 transition">＋</span>
            </summary>
            <p className="mt-2 text-neutral-700">{f.a}</p>
          </motion.details>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------ Footer ---------------------------- */
function SiteFooter() {
  const nav = useNavigate();
  return (
    <footer className="w-full bg-[rgba(82,82,82,0.02)]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 py-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-[#111]">
        <div className="flex items-center gap-3">
          <img src="/binomi-logo-1@2x.png" alt="Binomi" className="h-[72px] w-[78px] object-contain" />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="m-0 font-extrabold text-[20px]">Contact</h3>
          <div className="flex flex-col gap-1 text-[16px]">
            <div><span className="font-semibold">Tel</span><span>: +216 99485800</span></div>
            <div><span className="font-semibold">Mail</span><span>: binomi@gmail.com</span></div>
            <div><span className="font-semibold">Adresse</span><span>: Faculté des Sciences de Tunis</span></div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="m-0 font-bold text-[20px]">Liens</h3>
          <button
            onClick={() => nav("/terms-of-conditions")}
            className="text-left text-[16px] hover:text-brand transition underline-offset-4 hover:underline"
          >
            Les conditions générales d&apos;utilisation
          </button>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------- Page ----------------------------- */
export default function About() {
  return (
    <motion.main
      className="flex flex-col min-h-screen"
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.04 } } }}
    >
      <Header />
      <HeroAbout />
      <MissionVision />
      <Process />
      <Values />
      <Stats />
      <Testimonials />
      <FAQ />

      {/* Closing CTA */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 py-10 sm:py-14 lg:py-16">
        <div className="rounded-2xl border border-red-100 bg-gradient-to-r from-[#fff6f6] to-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold">
              Prêt(e) à trouver votre <span className="text-brand">Binomi</span> ?
            </h3>
            <p className="mt-2 text-neutral-700">
              Créez un profil en quelques minutes et match avec des colocataires compatibles.
            </p>
          </div>
          <div className="flex gap-3">
            <NavLink
              to="/signup"
              className="btn-brand"
            >
              Commencer
            </NavLink>
            <NavLink
              to="/login"
              className="inline-flex items-center justify-center rounded-xl px-4 py-3 font-semibold border border-brand text-brand bg-white hover:bg-neutral-100"
            >
              Se connecter
            </NavLink>
          </div>
        </div>
      </section>

      <SiteFooter />
    </motion.main>
  );
}
