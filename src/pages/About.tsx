
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Factory,
  FlaskConical,
  Globe,
  Heart,
  Pause,
  Play,
  ShieldCheck,
  Truck,
  Users,
  Wheat,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

// Brand and company images
import proudlySALogo from "@/assets/proudly-sa-logo.png";
import companyBanner from "@/assets/company-banner.webp";
import productDisplay from "@/assets/facility_outdoor_3.webp";
import facility from "@/assets/facility_outside_location.webp";
import boardroomMeeting from "@/assets/boardroom-meeting.jpg";
import reception from "@/assets/reception.webp";
import facilityOutdoor from "@/assets/facility_outdoor.webp";
import MnHProducts from "@/assets/mnh_vuma_and_soya.jpeg";
import reganPaulusCeo from "@/assets/regan_paulus_ceo.webp";
import leadershipTeamImage from "@/assets/ceo_co_hr_coo.webp";

// Facility slideshow images
import prod1 from "@/assets/prod_1.webp";
import prod2 from "@/assets/prod_2.webp";
import prod3 from "@/assets/prod_3.webp";
import prod4 from "@/assets/prod_4.webp";
import prod5 from "@/assets/prod_5.webp";
import prod6 from "@/assets/prod_6.webp";
import prod7 from "@/assets/prod_7.webp";
import outside1 from "@/assets/outside_1.webp";
import outside2 from "@/assets/outside_2.webp";
import outside3 from "@/assets/outside_3.webp";
import outside4 from "@/assets/outside_4.webp";
import outside5 from "@/assets/outside_5.webp";
import outside6 from "@/assets/outside_6.webp";
import outside7 from "@/assets/outside_7.webp";
import outside8 from "@/assets/outside_8.webp";
import djiLatest from "@/assets/DJI_20260506155948_0139_D.webp";

// Quality and product images
import labWebp from "@/assets/lab.webp";
import laboratoryWebp from "@/assets/laboratory.webp";
import pVuma from "@/assets/mnh_vuma_instant_porrige.webp";
import pCornSoya from "@/assets/mnh_corn_soya.webp";
import pMaizeMeal from "@/assets/mnh_maize_meal.webp";
import pSoyaFlour from "@/assets/mnh_soya_flour.webp";
import pMinceBeef from "@/assets/mnh_soya_mince_beef.webp";
import pMinceChicken from "@/assets/mnh_soya_mince_chicken.webp";
import pMinceOxtail from "@/assets/mnh_soya_mince_ox_tail.webp";

// Distribution image
import loadingImage from "@/assets/loading.webp";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -28 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 28 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const sectionViewport = { once: true, amount: 0.15 };

const leadershipTeam = [
  {
    name: "Regan Paulus",
    role: "Founder & CEO",
    description:
      "Born in Swartland and raised in Atlantis. Resilient, ambitious, and community-focused, with a commitment to creating impact beyond profit.",
    quote:
      "We are not just building a business, we are building a solution to hunger.",
  },
  {
    name: "Isabella Nedouvhada",
    role: "Compliance Officer",
    description:
      "Responsible for regulatory compliance and supporting the company's quality and operational standards.",
  },
  {
    name: "Storme Paulus",
    role: "Shareholder, Director & HR Officer",
    description:
      "Focused on building a people-centred culture and supporting the growth and development of the workforce.",
  },
  {
    name: "Fulufhelo Nedouvhada",
    role: "Chief Operations Officer",
    description:
      "An experienced executive across manufacturing, finance, and supply chain logistics. She brings technical and strategic expertise to operational planning, resource utilisation, and team development.",
  },
];

const values = [
  {
    number: "01",
    icon: Heart,
    title: "Nutrition First",
    description:
      "We place nutritional value at the centre of product development, with a focus on helping address malnutrition and food insecurity.",
  },
  {
    number: "02",
    icon: Users,
    title: "Community Focus",
    description:
      "We recognise the importance of communities, institutions, and organisations in building stronger food systems.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Quality Mindset",
    description:
      "We value consistency, responsible production, and attention to quality throughout the manufacturing process.",
  },
  {
    number: "04",
    icon: Globe,
    title: "Sustainable Impact",
    description:
      "We aim to contribute to local economic development and create lasting value through food manufacturing.",
  },
];

const facilityHighlights = [
  {
    number: "01",
    icon: Factory,
    title: "Grain Processing",
    description:
      "Processing capabilities focused on maize and soya, supporting the production of food ingredients and nutrition products.",
    image: prod3,
    imageAlt: "Grain processing machinery inside the manufacturing facility",
  },
  {
    number: "02",
    icon: Wheat,
    title: "Raw Material Handling",
    description:
      "The receiving, movement, storage, and preparation of raw materials are important stages in the food manufacturing process.",
    image: prod5,
    imageAlt: "Industrial material handling and conveying equipment",
  },
  {
    number: "03",
    icon: FlaskConical,
    title: "Quality Control",
    description:
      "Quality-focused processes and laboratory facilities support product assessment and manufacturing oversight.",
    image: labWebp,
    imageAlt: "Mint and Honey quality control laboratory",
  },
  {
    number: "04",
    icon: Truck,
    title: "Packing & Distribution",
    description:
      "Preparing finished products for loading, dispatch, and delivery to customers, institutions, and bulk buyers.",
    image: loadingImage,
    imageAlt: "Finished products being loaded for distribution",
  },
];

const timeline = [
  {
    year: "2018",
    event:
      "Mint & Honey was founded with a mission to contribute to the fight against malnutrition.",
  },
  {
    year: "2019",
    event:
      "The company began its journey working with school feeding programmes.",
  },
  {
    year: "2020",
    event:
      "The business expanded its focus to NGOs and community kitchens.",
  },
  {
    year: "2021",
    event: "The Super Cereal Plus (CSB+) product line was introduced.",
  },
  {
    year: "2024",
    event:
      "The company continued developing its nationwide distribution network.",
  },
  {
    year: "2025",
    event:
      "The Atlantis agro-processing facility became a central part of the company's manufacturing ambitions.",
  },
];

const audiences = [
  {
    number: "01",
    title: "Food Manufacturers",
    description:
      "Businesses seeking maize, soya, and related food ingredients for their manufacturing operations.",
  },
  {
    number: "02",
    title: "Humanitarian Organisations",
    description:
      "Organisations working to improve food access, nutrition, and support for vulnerable communities.",
  },
  {
    number: "03",
    title: "Government Programmes",
    description:
      "Public-sector initiatives and institutional feeding programmes with food supply requirements.",
  },
  {
    number: "04",
    title: "Schools & ECD Centres",
    description:
      "Educational institutions and early childhood development centres with a focus on learner nutrition.",
  },
  {
    number: "05",
    title: "Bulk Buyers",
    description:
      "Institutional and commercial buyers looking for dependable product supply and bulk-order arrangements.",
  },
  {
    number: "06",
    title: "Agricultural Suppliers",
    description:
      "Agricultural businesses and suppliers interested in contributing to local and regional food value chains.",
  },
];

const qualityCapabilities = [
  "Raw material assessment",
  "Product consistency checks",
  "Nutritional formulation and fortification processes",
  "Production process monitoring",
  "Product handling and packaging oversight",
  "Continuous quality improvement",
];

const productFeatures = [
  "Maize and soya-based product range",
  "Fortified nutrition product options",
  "Products developed for different food applications",
  "Soya-based alternatives and ingredients",
  "Bulk supply opportunities for institutions and businesses",
];

const productImages = [
  {
    src: pMaizeMeal,
    alt: "Mint & Honey maize meal",
    name: "Maize Meal",
  },
  {
    src: pSoyaFlour,
    alt: "Mint & Honey soya flour",
    name: "Soya Flour",
  },
  {
    src: pCornSoya,
    alt: "Mint & Honey corn and soya product",
    name: "Corn & Soya",
  },
  {
    src: pVuma,
    alt: "Mint & Honey Vuma instant porridge",
    name: "Vuma Porridge",
  },
  {
    src: pMinceChicken,
    alt: "Mint & Honey soya mince chicken flavour",
    name: "Soya Mince",
  },
  {
    src: pMinceBeef,
    alt: "Mint & Honey soya mince beef flavour",
    name: "Soya Mince",
  },
  {
    src: pMinceOxtail,
    alt: "Mint & Honey soya mince oxtail flavour",
    name: "Soya Mince",
  },
];

const facilitySlides = [
  {
    src: outside1,
    tag: "The Facility",
    headline: "A Manufacturing Vision in Atlantis",
    body: "Mint & Honey's Atlantis agro-processing facility forms part of the company's ambition to strengthen food manufacturing and nutrition supply in South Africa.",
  },
  {
    src: outside2,
    tag: "Infrastructure",
    headline: "Designed Around Production",
    body: "The facility represents an integrated manufacturing environment, bringing together the infrastructure needed to support grain processing and food production.",
  },
  {
    src: outside3,
    tag: "Logistics",
    headline: "Connecting Production to Supply",
    body: "Efficient movement of raw materials and finished products is an important part of a manufacturing operation serving commercial and institutional markets.",
  },
  {
    src: outside4,
    tag: "Our Location",
    headline: "Proudly Rooted in Atlantis",
    body: "Based in Atlantis Industrial in the Western Cape, Mint & Honey is building its manufacturing story in a community with an important place in South Africa's industrial landscape.",
  },
  {
    src: outside5,
    tag: "Infrastructure",
    headline: "Building Manufacturing Capacity",
    body: "The facility development imagery reflects a longer-term focus on production capability, operational efficiency, and food supply.",
  },
  {
    src: outside6,
    tag: "Our Location",
    headline: "Part of the Atlantis Industrial Community",
    body: "A location that connects the business to industrial infrastructure, suppliers, transport routes, and the wider Western Cape economy.",
  },
  {
    src: prod3,
    tag: "Production",
    headline: "The Manufacturing Environment",
    body: "A closer look at the production environment and equipment associated with grain processing and food manufacturing.",
  },
  {
    src: prod1,
    tag: "Processing",
    headline: "Grain Processing Equipment",
    body: "Processing machinery plays an important role in preparing maize and soya ingredients for a range of food applications.",
  },
  {
    src: prod2,
    tag: "Processing",
    headline: "Purposeful Production Systems",
    body: "Production equipment and processing stages form part of the company's approach to developing consistent food products.",
  },
  {
    src: prod4,
    tag: "Processing",
    headline: "Preparation & Milling",
    body: "Raw material preparation is an important stage in the journey from agricultural inputs to finished food products.",
  },
  {
    src: prod5,
    tag: "Production",
    headline: "Movement Through the Process",
    body: "Conveying and handling systems support the movement of materials through different stages of production.",
  },
  {
    src: prod6,
    tag: "Product Development",
    headline: "Nutrition Through Formulation",
    body: "Product formulation and fortification are important considerations in the development of nutrition-focused food products.",
  },
  {
    src: prod7,
    tag: "Operations",
    headline: "An Operational Environment",
    body: "An organised manufacturing environment supports the handling, movement, and management of materials and finished products.",
  },
  {
    src: outside7,
    tag: "Development",
    headline: "Developing the Next Phase",
    body: "The facility development imagery documents the company's infrastructure ambitions and its longer-term manufacturing plans.",
  },
  {
    src: outside8,
    tag: "Development",
    headline: "Growing with Purpose",
    body: "The company's development journey is focused on building capacity to serve food manufacturers and nutrition-focused supply programmes.",
  },
  {
    src: djiLatest,
    tag: "A Wider View",
    headline: "The Atlantis Site from Above",
    body: "An aerial perspective of the site and its surrounding industrial environment.",
  },
  {
    src: MnHProducts,
    tag: "Our Products",
    headline: "From Manufacturing to Nutrition",
    body: "A selection of Mint & Honey products developed around maize, soya, and nutrition-focused food applications.",
  },
];

const AUTO_INTERVAL = 5500;

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="mb-12 max-w-3xl">
      <p
        className={`mb-4 text-xs font-semibold uppercase tracking-[0.24em] ${
          light ? "text-mint" : "text-mint-dark"
        }`}
      >
        {eyebrow}
      </p>

      <h2
        className={`font-display text-3xl leading-tight md:text-4xl lg:text-5xl ${
          light ? "text-primary-foreground" : "text-foreground"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed ${
            light
              ? "text-primary-foreground/65"
              : "text-muted-foreground"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function FacilitySlideshow() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const total = facilitySlides.length;
  const slide = facilitySlides[current];

  const goTo = (index: number, dir: number) => {
    setDirection(dir);
    setCurrent((index + total) % total);
  };

  const next = () => goTo(current + 1, 1);
  const previous = () => goTo(current - 1, -1);

  useEffect(() => {
    if (paused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setCurrent((previousIndex) => (previousIndex + 1) % total);
    }, AUTO_INTERVAL);

    return () => window.clearInterval(timer);
  }, [paused, prefersReducedMotion, total]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: prefersReducedMotion ? 0 : dir > 0 ? "7%" : "-7%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: prefersReducedMotion ? 0 : 0.7 },
    },
    exit: (dir: number) => ({
      x: prefersReducedMotion ? 0 : dir > 0 ? "-5%" : "5%",
      opacity: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.4 },
    }),
  };

  return (
    <section
      className="relative isolate min-h-[620px] overflow-hidden bg-foreground md:min-h-[700px]"
      aria-label="Mint and Honey manufacturing facility"
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          <img
            src={slide.src}
            alt={slide.headline}
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex min-h-[620px] flex-col justify-end md:min-h-[700px]">
        <div className="container mx-auto w-full px-5 pb-14 pt-28 md:px-8 md:pb-20">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-mint" />
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-mint">
              {slide.tag}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
              className="max-w-3xl"
            >
              <h2 className="mb-5 font-display text-4xl leading-tight text-white md:text-5xl lg:text-6xl">
                {slide.headline}
              </h2>

              <p className="max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                {slide.body}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center gap-3">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous facility image"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-mint hover:bg-mint hover:text-foreground"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next facility image"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-mint hover:bg-mint hover:text-foreground"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
              className="ml-1 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-white hover:bg-white/10"
            >
              {paused ? (
                <Play className="h-4 w-4" />
              ) : (
                <Pause className="h-4 w-4" />
              )}
            </button>

            <span className="ml-auto text-xs tabular-nums tracking-widest text-white/65">
              {String(current + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className="mt-5 h-px w-full max-w-xl overflow-hidden bg-white/25">
            <motion.div
              key={`${current}-${paused}`}
              className="h-full bg-mint"
              initial={{ width: "0%" }}
              animate={{ width: paused ? "0%" : "100%" }}
              transition={{
                duration:
                  paused || prefersReducedMotion
                    ? 0
                    : AUTO_INTERVAL / 1000,
                ease: "linear",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const About = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-background">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-foreground">
        <div className="absolute inset-0">
          <img
            src={companyBanner}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-25"
            loading="eager"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/90 to-foreground/65" />
        </div>

        <div className="container relative mx-auto px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-40">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="max-w-2xl"
            >
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-10 bg-mint" />
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-mint">
                  About Mint & Honey
                </span>
              </div>

              <h1 className="font-display text-4xl leading-[1.08] text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl">
                Manufacturing nutrition.
                <span className="mt-2 block text-mint">
                  Enriching lives.
                </span>
              </h1>

              <p className="mt-8 max-w-xl text-base leading-relaxed text-primary-foreground/70 md:text-lg">
                Mint &amp; Honey is a Proudly South African agro-processing
                and food manufacturing company specialising in maize, soya,
                and fortified nutrition products for commercial and
                institutional markets.
              </p>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-primary-foreground/55 md:text-base">
                Our work brings food manufacturing and the broader ambition
                of improving nutrition and food security together.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Button variant="mint" size="lg" asChild>
                  <Link to="/contact">
                    Talk to Our Team
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>

                <img
                  src={proudlySALogo}
                  alt="Proudly South African"
                  className="h-12 w-auto object-contain"
                  loading="lazy"
                />
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeRight}
              transition={{ delay: 0.15 }}
              className="relative mx-auto w-full max-w-lg"
            >
              <div className="absolute -right-5 -top-5 h-28 w-28 border-r border-t border-mint/60" />
              <div className="absolute -bottom-5 -left-5 h-28 w-28 border-b border-l border-mint/60" />

              <div className="relative overflow-hidden bg-white/5 p-5 md:p-8">
                <img
                  src={MnHProducts}
                  alt="Mint & Honey maize and soya product range"
                  className="mx-auto max-h-[430px] w-full object-contain"
                  loading="eager"
                  decoding="async"
                />
              </div>

              <p className="mt-5 text-right text-xs uppercase tracking-[0.2em] text-primary-foreground/45">
                Food manufacturing · South Africa
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={sectionViewport}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-mint-dark">
                Who We Are
              </p>

              <h2 className="mt-5 font-display text-3xl leading-tight text-foreground md:text-4xl">
                A food manufacturing company with a bigger purpose.
              </h2>
            </motion.div>

            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="show"
              viewport={sectionViewport}
              className="max-w-3xl"
            >
              <p className="text-lg leading-relaxed text-foreground md:text-xl">
                We believe food manufacturing can do more than produce
                products. It can contribute to stronger food systems, wider
                access to nutrition, and opportunities for local industry.
              </p>

              <p className="mt-6 leading-relaxed text-muted-foreground">
                Mint &amp; Honey focuses on the processing of maize and soya
                and the development of nutrition-focused products. Our work
                connects manufacturing capability with the needs of food
                manufacturers, institutions, and organisations working in
                food security.
              </p>

              <div className="mt-9 border-l-2 border-mint pl-6">
                <p className="font-display text-xl italic leading-relaxed text-foreground md:text-2xl">
                  "We are not just building a business, we are building a
                  solution to hunger."
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Our guiding ambition
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="bg-muted py-20 md:py-28">
        <div className="container mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="The People Behind the Work"
            title="Leadership grounded in purpose."
            description="Meet the people guiding Mint & Honey's business, operations, and commitment to food manufacturing."
          />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={sectionViewport}
            className="mb-14 overflow-hidden"
          >
            <img
              src={leadershipTeamImage}
              alt="Mint & Honey leadership team"
              className="max-h-[460px] w-full object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </motion.div>

          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {leadershipTeam.map((member, index) => (
              <motion.article
                key={member.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={sectionViewport}
                transition={{ delay: index * 0.08 }}
                className="border-t border-border pt-5"
              >
                <p className="mb-5 text-xs font-semibold tracking-widest text-mint-dark">
                  0{index + 1}
                </p>

                <h3 className="font-display text-xl text-foreground">
                  {member.name}
                </h3>

                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-mint-dark">
                  {member.role}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  {member.description}
                </p>

                {member.quote && (
                  <p className="mt-5 border-l-2 border-mint pl-4 text-sm italic leading-relaxed text-foreground/75">
                    "{member.quote}"
                  </p>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP MESSAGE */}
      <section className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-5 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              viewport={sectionViewport}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="absolute -bottom-4 -right-4 h-2/3 w-2/3 border-b border-r border-mint" />

              <img
                src={reganPaulusCeo}
                alt="Regan Paulus, Founder and CEO of Mint & Honey"
                className="relative z-10 aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </motion.div>

            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="show"
              viewport={sectionViewport}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-mint-dark">
                A Message from Our Founder
              </p>

              <h2 className="mt-5 font-display text-3xl leading-tight text-foreground md:text-5xl">
                Nutrition should create opportunity.
              </h2>

              <blockquote className="mt-8 border-l-2 border-mint pl-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
                "Our key objective is to contribute to the saving of
                children's lives and the prevention of stunting and wasting
                so that children globally will have the best chance of
                growing up to lead productive lives and achieve their
                God-given purpose."
              </blockquote>

              <div className="mt-7">
                <p className="font-display text-lg font-semibold text-foreground">
                  Regan Paulus
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-mint-dark">
                  Founder &amp; CEO
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FACILITY STORY */}
      <section className="bg-foreground py-20 md:py-28">
        <div className="container mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Manufacturing"
            title="Building the capacity to produce."
            description="Our Atlantis facility is central to the Mint & Honey manufacturing story. It represents our focus on processing, product development, and building a platform for future growth."
            light
          />

          <div className="grid gap-4 md:grid-cols-4">
            {[
              {
                src: facility,
                alt: "Mint & Honey facility exterior",
                span: "md:col-span-2",
              },
              {
                src: boardroomMeeting,
                alt: "Mint & Honey boardroom",
                span: "",
              },
              {
                src: reception,
                alt: "Mint & Honey reception area",
                span: "",
              },
              {
                src: facilityOutdoor,
                alt: "Mint & Honey facility outdoor area",
                span: "md:col-span-2",
              },
            ].map((image, index) => (
              <motion.div
                key={image.alt}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={sectionViewport}
                transition={{ delay: index * 0.07 }}
                className={`group relative aspect-[4/3] overflow-hidden bg-white/5 ${image.span}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITY SLIDESHOW */}
      <FacilitySlideshow />

      {/* MANUFACTURING CAPABILITIES - ZIGZAG LAYOUT */}
      <section className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Our Capabilities"
            title="The elements behind food production."
            description="Our manufacturing focus brings together raw material handling, processing, quality oversight, and the movement of finished products."
          />

          <div className="border-t border-border">
            {facilityHighlights.map((item, index) => {
              const imageFirst = index % 2 === 1;

              return (
                <motion.article
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={sectionViewport}
                  className="grid items-center gap-8 border-b border-border py-10 md:grid-cols-2 md:gap-14 md:py-12 lg:gap-20"
                >
                  {/* IMAGE */}
                  <div
                    className={`overflow-hidden bg-muted ${
                      imageFirst ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="aspect-[5/4] w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                    />
                  </div>

                  {/* CONTENT */}
                  <div
                    className={`${
                      imageFirst ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    <div className="mb-7 flex items-center gap-4">
                      <span className="text-sm font-semibold tracking-widest text-mint-dark">
                        {item.number}
                      </span>

                      <span className="h-px w-8 bg-mint-dark/40" />

                      <item.icon className="h-5 w-5 text-mint-dark" />
                    </div>

                    <h3 className="font-display text-2xl text-foreground md:text-3xl lg:text-4xl">
                      {item.title}
                    </h3>

                    <p className="mt-5 max-w-lg text-base leading-8 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* QUALITY */}
      <section className="bg-muted py-20 md:py-28">
        <div className="container mx-auto px-5 md:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              viewport={sectionViewport}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-mint-dark">
                Quality &amp; Assurance
              </p>

              <h2 className="mt-5 font-display text-3xl leading-tight text-foreground md:text-5xl">
                Quality is built into the process.
              </h2>

              <p className="mt-6 leading-relaxed text-muted-foreground">
                Food manufacturing requires attention at every stage. From
                the handling of raw materials to product preparation and
                packaging, quality considerations are an important part of
                our approach.
              </p>

              <div className="mt-9 space-y-4">
                {qualityCapabilities.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint-dark" />
                    <span className="text-sm leading-relaxed text-foreground">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-8 max-w-xl text-xs leading-relaxed text-muted-foreground">
                Specific certification and accreditation claims should be
                confirmed against current company documentation before
                publication.
              </p>
            </motion.div>

            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="show"
              viewport={sectionViewport}
              className="space-y-4"
            >
              <div className="overflow-hidden bg-white">
                <img
                  src={laboratoryWebp}
                  alt="Mint & Honey laboratory"
                  className="aspect-[5/4] w-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="overflow-hidden">
                  <img
                    src={labWebp}
                    alt="Quality laboratory equipment"
                    className="aspect-square w-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="overflow-hidden">
                  <img
                    src={productDisplay}
                    alt="Mint & Honey product display"
                    className="aspect-square w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PURPOSE */}
      <section className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Our Purpose"
            title="Why we do what we do."
            description="Our purpose connects the work of food manufacturing with the wider need for accessible, nutritious food."
          />

          <div className="grid gap-12 border-y border-border py-10 md:grid-cols-2 md:gap-20 md:py-14">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              viewport={sectionViewport}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint-dark">
                Our Mission
              </p>

              <h3 className="mt-4 font-display text-2xl text-foreground md:text-3xl">
                Contributing to better nutrition and food security.
              </h3>

              <p className="mt-5 leading-relaxed text-muted-foreground">
                To fight malnutrition, improve food security, support
                vulnerable communities, strengthen local economies, and
                contribute to better nutrition through food manufacturing.
              </p>
            </motion.div>

            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="show"
              viewport={sectionViewport}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint-dark">
                Our Vision
              </p>

              <h3 className="mt-4 font-display text-2xl text-foreground md:text-3xl">
                A recognised producer of nutrition-focused food products.
              </h3>

              <p className="mt-5 leading-relaxed text-muted-foreground">
                To become a leading producer of fortified nutrition products,
                expanding our manufacturing capabilities and contributing to
                stronger food systems across Africa and beyond.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-muted py-20 md:py-28">
        <div className="container mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="What Guides Us"
            title="Principles behind every decision."
            description="Our values shape how we approach our products, our people, and the communities connected to our work."
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.article
                key={value.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={sectionViewport}
                transition={{ delay: index * 0.08 }}
                className="border-t border-border pt-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-widest text-mint-dark">
                    {value.number}
                  </span>

                  <value.icon className="h-5 w-5 text-mint-dark" />
                </div>

                <h3 className="mt-8 font-display text-xl text-foreground">
                  {value.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-5 md:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              viewport={sectionViewport}
            >
              <div className="grid grid-cols-6 gap-3">
                {productImages.map((product, index) => (
                  <div
                    key={product.alt}
                    className={`group flex items-center justify-center overflow-hidden bg-muted p-3 ${
                      index === 3
                        ? "col-span-4 row-span-2"
                        : index === 6
                          ? "col-span-3"
                          : "col-span-2"
                    }`}
                  >
                    <img
                      src={product.src}
                      alt={product.alt}
                      className="max-h-40 w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="show"
              viewport={sectionViewport}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-mint-dark">
                Our Product Range
              </p>

              <h2 className="mt-5 font-display text-3xl leading-tight text-foreground md:text-5xl">
                Products developed around everyday nutrition.
              </h2>

              <p className="mt-6 leading-relaxed text-muted-foreground">
                Our range includes Vuma Instant Porridge, maize meal, soya
                flour, corn and soya products, Super Cereal Plus, and soya
                mince varieties. These products serve different food
                applications and customer requirements.
              </p>

              <div className="mt-8 space-y-4">
                {productFeatures.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint-dark" />
                    <span className="text-sm text-foreground">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <Button variant="mint" size="lg" className="mt-9" asChild>
                <Link to="/products">
                  Explore Our Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="bg-foreground py-20 md:py-28">
        <div className="container mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Our Markets"
            title="Who we aim to serve."
            description="We work across food manufacturing and nutrition-focused markets, with products and supply opportunities suited to different organisational needs."
            light
          />

          <div className="grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">
            {audiences.map((audience, index) => (
              <motion.article
                key={audience.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={sectionViewport}
                transition={{ delay: index * 0.06 }}
                className="border-t border-white/15 py-7"
              >
                <p className="text-xs font-semibold tracking-widest text-mint">
                  {audience.number}
                </p>

                <h3 className="mt-5 font-display text-xl text-primary-foreground">
                  {audience.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/60">
                  {audience.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* COMPANY JOURNEY */}
      <section className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={sectionViewport}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-mint-dark">
                Our Story
              </p>

              <h2 className="mt-5 font-display text-3xl leading-tight text-foreground md:text-5xl">
                A journey of growth and purpose.
              </h2>

              <p className="mt-6 leading-relaxed text-muted-foreground">
                From the company's beginnings to the development of its
                manufacturing ambitions, each stage represents another step
                in the Mint &amp; Honey story.
              </p>
            </motion.div>

            <div className="relative border-l border-border pl-8 md:pl-12">
              {timeline.map((item, index) => (
                <motion.article
                  key={item.year}
                  variants={fadeLeft}
                  initial="hidden"
                  whileInView="show"
                  viewport={sectionViewport}
                  transition={{ delay: index * 0.07 }}
                  className="relative pb-10 last:pb-0"
                >
                  <span className="absolute -left-[36px] top-1 h-3 w-3 rounded-full border-2 border-mint bg-background md:-left-[52px]" />

                  <p className="text-sm font-semibold tracking-widest text-mint-dark">
                    {item.year}
                  </p>

                  <p className="mt-3 max-w-xl text-base leading-relaxed text-foreground">
                    {item.event}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative isolate overflow-hidden bg-honey py-20 md:py-28">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-secondary-foreground/10" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-secondary-foreground/10" />

        <div className="container relative mx-auto px-5 text-center md:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={sectionViewport}
            className="mx-auto max-w-3xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-secondary-foreground/65">
              Let's Work Together
            </p>

            <h2 className="mt-5 font-display text-4xl leading-tight text-secondary-foreground md:text-6xl">
              Let's build better food supply together.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-secondary-foreground/75">
              Whether you are a food manufacturer, institutional buyer, or
              organisation working in nutrition and food security, let's
              discuss how Mint &amp; Honey can support your requirements.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Button variant="mint" size="lg" asChild>
                <Link to="/contact">
                  Get in Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button
                size="lg"
                asChild
                className="border border-emerald-950 bg-emerald-950 px-7 text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-900 hover:shadow-lg"
              >
                <Link to="/bulk-orders">
                  Discuss Bulk Orders
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default About;
