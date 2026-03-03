// src/pages/Home.jsx
import { useCallback, useMemo, useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import ScrollStack, { ScrollStackItem } from "../components/ui/ScrollStack";

/** Easing + helpers */
const EASE = [0.22, 1, 0.36, 1];
const fadeUp = (y = 20, d = 0) => ({
  hidden: { opacity: 0, y },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: d } },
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
          <img src="/binomi-logo.svg" alt="Binomi" className="h-10 w-auto object-contain" loading="lazy" />
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex">
          <ul className="flex items-center gap-8">
            <li>
              <NavLink to="/" className="font-semibold text-black hover:text-brand transition">
                Accueil
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className="font-semibold text-black hover:text-brand transition">
                A&nbsp;propos
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* CTA + burger */}
        <div className="flex items-center gap-3">
          <motion.button
            onClick={() => nav("/signup")}
            className="hidden sm:inline-flex items-center justify-center rounded-xl px-4 py-2.5 font-semibold text-white bg-brand shadow-brand transition hover:bg-brand-hover hover:shadow-brand-strong"
            whileHover={{ scale: prefersReduced ? 1 : 1.02 }}
            whileTap={{ scale: prefersReduced ? 1 : 0.98 }}
          >
            Créer un compte
          </motion.button>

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
          <NavLink to="/" className="font-semibold text-black hover:text-brand transition" onClick={() => setOpen(false)}>
            Accueil
          </NavLink>
          <NavLink to="/about" className="font-semibold text-black hover:text-brand transition" onClick={() => setOpen(false)}>
            A&nbsp;propos
          </NavLink>
          <button
            onClick={() => {
              setOpen(false);
              nav("/signup");
            }}
            className="mt-1 inline-flex items-center justify-center rounded-xl px-4 py-2.5 font-semibold text-white bg-brand shadow-brand transition hover:bg-brand-hover hover:shadow-brand-strong"
          >
            Créer un compte
          </button>
        </div>
      </motion.div>
    </motion.header>
  );
}

/* ------------------------------ Hero ------------------------------ */
function Hero() {
  const nav = useNavigate();
  const prefersReduced = useReducedMotion();
  const floatImg = useMemo(
    () => (prefersReduced ? {} : { y: [0, -10, 0], transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } }),
    [prefersReduced]
  );

  return (
    <div className="grid grid-cols-12 items-center gap-8">
      {/* Text */}
      <motion.div className="col-span-12 lg:col-span-7 flex flex-col gap-6" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <motion.h1 className="font-semibold leading-tight text-3xl sm:text-4xl lg:text-5xl text-black" variants={fadeUp(20, 0)}>
          <span className="text-brand">Vivez une belle expérience avec </span>
          <span className="text-brand">Binomi :</span>{" "}
          <span className="text-brand">Cherchez votre colocataire en ligne</span>
        </motion.h1>

        <motion.div className="text-[18px] sm:text-[20px] leading-7 sm:leading-8 tracking-wide text-black/90" variants={fadeUp(20, 0.05)}>
          <p>La recherche d&apos;une colocation peut être stressante,</p>
          <p>surtout si l’on tombe sur la mauvaise personne.</p>
          <p>‘Binomi’ vous rend la tâche plus facile et surtout plus</p>
          <p>excitante que jamais. Curieux de savoir comment ça marche ?</p>
        </motion.div>

        <motion.div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1" variants={fadeUp(20, 0.1)}>
          <motion.button
            onClick={() => nav("/login")}
            className="inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold text-white bg-brand shadow-brand transition hover:bg-brand-hover hover:shadow-brand-strong"
            whileHover={{ scale: prefersReduced ? 1 : 1.02 }}
            whileTap={{ scale: prefersReduced ? 1 : 0.98 }}
          >
            Se connecter
          </motion.button>

          <motion.button
            onClick={() => nav("/signup")}
            className="inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold border border-brand text-brand bg-white transition hover:border-brand-hover hover:bg-neutral-100"
            whileHover={{ scale: prefersReduced ? 1 : 1.02 }}
            whileTap={{ scale: prefersReduced ? 1 : 0.98 }}
          >
            S’inscrire
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Image */}
      <motion.div className="col-span-12 lg:col-span-5 flex justify-center lg:justify-end">
        <motion.img
          src="/manpng@2x.png"
          loading="lazy"
          alt="Binomi hero"
          className="w-full max-w-[520px] object-contain"
          initial={{ opacity: 0, scale: prefersReduced ? 1 : 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          animate={floatImg}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
        />
      </motion.div>
    </div>
  );
}

/* ----------------------- Filters Feature block -------------------- */
function FiltersFeature() {
  const nav = useNavigate();
  const prefersReduced = useReducedMotion();

  return (
    <div className="grid grid-cols-12 items-center gap-8">
      {/* Accent bubble on md+ */}
      <div className="hidden md:flex col-span-1 justify-center">
        <div className="h-[58px] w-[58px] rounded-full bg-brand" />
      </div>

      {/* Text */}
      <motion.div className="col-span-12 md:col-span-6 flex flex-col gap-4 text-black" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <motion.h2 className="font-semibold leading-[1.4] text-2xl sm:text-3xl lg:text-[30px]" variants={fadeUp(18, 0)}>
          Cherchez vous des colocataires avec des <span className="text-brand">filtres détaillés</span>
        </motion.h2>

        <motion.div className="text-[16px] sm:text-[18px] leading-[30px] text-[#111]" variants={fadeUp(18, 0.05)}>
          <p className="whitespace-pre-wrap font-semibold">
            Cherchez des colocs ou ajoutez votre chambre à la liste de recherche
          </p>
          <p>→ Affinez votre recherche grâce à nos filtres et ajoutez la</p>
          <p>chambre qui se libère dans votre colocation pour plus de visibilité</p>
        </motion.div>

        <motion.div className="pt-1" variants={fadeUp(18, 0.1)}>
          <motion.button
            onClick={() => nav("/login")}
            className="inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold border border-brand text-brand bg-white transition hover:border-brand-hover hover:bg-neutral-100"
            whileHover={{ scale: prefersReduced ? 1 : 1.02 }}
            whileTap={{ scale: prefersReduced ? 1 : 0.98 }}
          >
            Ajouter votre chambre
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Image */}
      <motion.div className="col-span-12 md:col-span-5 flex justify-center md:justify-end">
        <motion.img
          src="/phoneimg@2x.png"
          loading="lazy"
          alt="Phone preview"
          className="w-full max-w-[520px] h-[414px] object-cover rounded-xl"
          initial={{ opacity: 0, scale: prefersReduced ? 1 : 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
        />
      </motion.div>
    </div>
  );
}

/* ------------------------- Swipe & Match block -------------------- */
function SwipeMatch() {
  const nav = useNavigate();
  const prefersReduced = useReducedMotion();

  return (
    <div className="grid grid-cols-12 items-center gap-8 text-[#252525]">
      {/* Image */}
      <motion.div
        className="col-span-12 lg:col-span-6"
        initial={{ opacity: 0, scale: prefersReduced ? 1 : 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div
          className="relative overflow-hidden rounded-xl w-full h-[420px] sm:h-[514px] bg-cover bg-no-repeat bg-top"
          style={{ backgroundImage: "url(/womanpng@3x.png)" }}
        >
          <img
            src="/womaenelementspng@2x.png"
            alt=""
            className="absolute top-[18%] right-[-8px] h-[88%] w-[93px] object-contain hidden"
            loading="lazy"
          />
        </div>
      </motion.div>

      {/* Text */}
      <motion.div className="col-span-12 lg:col-span-6 flex flex-col gap-6" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <motion.div className="flex items-start" variants={fadeUp(18, 0)}>
          <div className="h-[58px] w-[58px] rounded-full bg-brand" />
        </motion.div>

        <motion.h2 className="font-semibold text-black text-2xl sm:text-3xl lg:text-[30px] leading-[1.6]" variants={fadeUp(18, 0.05)}>
          Matchez, swipez pour plus de colocataires pour vous
        </motion.h2>

        <motion.div className="text-[16px] sm:text-[18px] leading-[30px] font-[450]" variants={fadeUp(18, 0.1)}>
          <p>
            <b>Swipe &amp; match vos colocs potentiels</b>
          </p>
          <p>
            → Commencez à swiper et trouvez les profils les plus compatibles et qui correspondent à votre mode de vie en tant que Colocataires
          </p>
        </motion.div>

        <motion.div variants={fadeUp(18, 0.12)}>
          <motion.button
            onClick={() => nav("/login")}
            className="inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold border border-brand text-brand bg-white transition hover:border-brand-hover hover:bg-neutral-100"
            whileHover={{ scale: prefersReduced ? 1 : 1.02 }}
            whileTap={{ scale: prefersReduced ? 1 : 0.98 }}
          >
            Voir les opportunités
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ------------------------- ScrollStack section -------------------- */
function FeaturesScrollSection() {
  return (
    <section className="px-4 sm:px-6 lg:px-12 py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Pourquoi choisir <span className="text-brand">Binomi</span> ?
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Trouvez le bon colocataire sans stress. Notre plateforme vous guide de A à Z — de la recherche
            aux matchs, jusqu’au premier contact.
          </p>
        </div>

        <ScrollStack>
          <ScrollStackItem>
            <h3 className="text-2xl font-semibold text-brand mb-2">
              Profils fiables et vérifiés
            </h3>
            <p className="text-gray-600">
              Des profils complets avec badges de vérification, centres d’intérêt et habitudes de vie pour
              vous aider à évaluer la compatibilité en un clin d’œil.
            </p>
          </ScrollStackItem>

          <ScrollStackItem>
            <h3 className="text-2xl font-semibold text-brand mb-2">
              Filtres détaillés, résultats pertinents
            </h3>
            <p className="text-gray-600">
              Affinez par budget, localisation, rythme de vie, préférences de colocation et plus encore — pour
              des résultats qui vous correspondent vraiment.
            </p>
          </ScrollStackItem>

          <ScrollStackItem>
            <h3 className="text-2xl font-semibold text-brand mb-2">
              Match &amp; messagerie en douceur
            </h3>
            <p className="text-gray-600">
              Découvrez vos matchs et lancez la conversation en toute simplicité pour organiser une visite ou un
              premier appel.
            </p>
          </ScrollStackItem>
        </ScrollStack>
      </div>
    </section>
  );
}

/* --------------------- Today's Roommates (cards) ------------------ */
function TraitChip({ iconSrc, label }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-sm">
      {iconSrc ? <img src={iconSrc} alt="" className="h-[21px] w-[21px] object-contain" loading="lazy" /> : null}
      <span className="text-[14px] leading-[21px] text-[#0c2b4a]">{label}</span>
    </div>
  );
}

function PersonCard({ name, img, chips = [], rightBadge = false }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: EASE }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="relative overflow-hidden rounded-2xl shadow w-full h-[500px] flex flex-col justify-end p-6"
    >
      <img src={img} alt={name} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[rgba(221,0,0,0.3)]" />

      <div className="relative z-10 flex items-start justify-between gap-2">
        <div className="flex flex-col gap-3">
          <h3 className="m-0 font-extrabold uppercase leading-[38px] text-white text-[28px]">{name}</h3>
          <div className="flex items-center gap-2 flex-wrap">
            {chips.map((c, idx) => (
              <TraitChip key={idx} iconSrc={c.icon} label={c.label} />
            ))}
          </div>
        </div>
        {rightBadge && <img src="/check-mark@2x.png" alt="" className="h-5 w-5 object-cover mt-1" loading="lazy" />}
      </div>
    </motion.article>
  );
}

function TodaysRoommates() {
  return (
    <section>
      <div className="flex flex-col gap-8">
        <h2 className="m-0 uppercase font-extrabold text-[30px] sm:text-[40px] lg:text-[50px] leading-tight text-black/80">
          les colocataires du jour
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-white">

          <PersonCard
            name="Louay"
            img="/louay-photo@2x.png"
            chips={[
              { icon: "/outputonlinepngtoolspng@2x.png", label: "Extrovertie" },
              { icon: "/outputonlinepngtools2png@2x.png", label: "Musique" },
            ]}
            rightBadge={true}
          />

          <PersonCard
            name="Meriem"
            img="/image-mariem@2x.png"
            chips={[
              { icon: "/outputonlinepngtoolspng@2x.png", label: "Introvertie" },
              { icon: "/outputonlinepngtools2png@2x.png", label: "Musique" },
            ]}
            rightBadge={true}
          />
          
          <PersonCard
            name="Mohamed"
            img="/hachicha-photo@2x.png"
            chips={[{ icon: "/outputonlinepngtools2png-1@2x.png", label: "Musique" }]}
            rightBadge={true}
          />
        </div>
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
          <img src="/binomi-logo-1@2x.png" alt="Binomi" className="h-[72px] w-[78px] object-contain" loading="lazy" />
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

/* ============================== PAGE ============================== */
export default function Home() {
  return (
    <motion.main
      className="flex flex-col min-h-screen"
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.04 } } }}
    >
      <Header />

      {/* Hero */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 py-12 sm:py-14 lg:py-16">
        <motion.div variants={fadeUp(16, 0)}>
          <Hero />
        </motion.div>
      </section>

      {/* Filters Feature */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 py-12 sm:py-14 lg:py-16">
        <motion.div variants={fadeUp(16, 0.02)}>
          <FiltersFeature />
        </motion.div>
      </section>

      {/* Swipe & Match */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 py-12 sm:py-14 lg:py-16">
        <motion.div variants={fadeUp(16, 0.04)}>
          <SwipeMatch />
        </motion.div>
      </section>

      {/* ScrollStack (new) */}
      <section className="mx-auto max-w-[1200px]">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={fadeUp(16, 0.06)}>
          <FeaturesScrollSection />
        </motion.div>
      </section>

      {/* Today's Roommates */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12 py-12 sm:py-14 lg:py-16">
        <motion.div variants={fadeUp(16, 0.08)}>
          <TodaysRoommates />
        </motion.div>
      </section>

      {/* Footer */}
      <SiteFooter />
    </motion.main>
  );
}
