
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Shield,
  Leaf,
  Award,
  Heart,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useInView } from "framer-motion";
import { Newsletter } from "@/components/Newsletter";
import { AsFeaturedOn } from "@/components/AsFeaturedOn";
import { LinkedInFeed } from "@/components/LinkedInFeed";
import { useEffect, useState, useRef, memo } from "react";
import { Hero } from "@/components/Hero";

// Image imports
import teamPhoto from "@/assets/ceo_co_hr_coo.webp";
import facilityInside from "@/assets/facility-aerial.jpg";
import Reception from "@/assets/reception.webp";

// Trusted partners logos
import atlantisLogo from "@/assets/atlantis.webp";
import dtiLogo from "@/assets/DTI-LOGO-1.webp";
import sadccLogo from "@/assets/sadcc_logo_800_450shar-50brig-20_c1.webp";
import sedaLogo from "@/assets/seda-logo.webp";
import sedfaLogo from "@/assets/SEDFA-LOGO.webp";
import WCdeptlogo from "@/assets/WC_dept_logo.webp";
import NEF_FUNDING_Logo from "@/assets/NEF_FUNDING_Logo.webp";
import AgriFood_logo from "@/assets/AgriFood_logo.webp";
import cput_logo from "@/assets/cput_logo.webp";

// ─── Types ─────────────────────────────────────────────────────

interface TrustedPartner {
  name: string;
  logo: string;
}

interface StatItem {
  value: string;
  label: string;
}

interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

// ─── Data ──────────────────────────────────────────────────────

const trustedPartners: TrustedPartner[] = [
  { name: "ASEZ", logo: atlantisLogo },
  { name: "DTI", logo: dtiLogo },
  { name: "SADCC", logo: sadccLogo },
  { name: "SEDA", logo: sedaLogo },
  { name: "SEDFA", logo: sedfaLogo },
  { name: "WC Dept", logo: WCdeptlogo },
  { name: "NEF Funding", logo: NEF_FUNDING_Logo },
  { name: "AgriFood", logo: AgriFood_logo },
  { name: "CPUT", logo: cput_logo },
];

const stats: StatItem[] = [
  { value: "98K+", label: "Kids Fed Every Week Day" },
  { value: "217+", label: "Partner Schools" },
  { value: "30+", label: "Years Experience" },
  { value: "6", label: "SDGs Supported" },
];

const testimonials: Testimonial[] = [
  {
    quote:
      "Mint & Honey has been instrumental in our school feeding program. The quality and nutritional value of their products is exceptional.",
    author: "Sarah Moloi",
    role: "Program Director, Ubuntu Feeding Initiative",
  },
  {
    quote:
      "Their commitment to child nutrition aligns perfectly with our organization's mission. A trusted partner in combating malnutrition.",
    author: "Dr. James Ndlovu",
    role: "Health Officer, Community Health Network",
  },
  {
    quote:
      "Affordable, nutritious, and consistently high quality. Mint & Honey products have become a staple in our community kitchens.",
    author: "Thembi Zulu",
    role: "Volunteer Coordinator, Hope Kitchen",
  },
];

const capabilities = [
  {
    number: "01",
    icon: Leaf,
    title: "Non-GMO ingredients",
    description:
      "A focus on non-GMO cereals, maize and soya products.",
  },
  {
    number: "02",
    icon: Shield,
    title: "Quality-focused production",
    description:
      "A commitment to quality throughout our manufacturing processes.",
  },
  {
    number: "03",
    icon: Award,
    title: "Fortified food solutions",
    description:
      "Products developed to support nutritional requirements.",
  },
  {
    number: "04",
    icon: Heart,
    title: "Nutrition with purpose",
    description:
      "Serving food manufacturers, institutions and feeding initiatives.",
  },
];

// ─── Animated Counter ──────────────────────────────────────────

const AnimatedCounter = memo(({ target }: { target: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [count, setCount] = useState(0);

  const numericValue =
    parseInt(target.replace(/[^0-9]/g, "")) || 0;

  useEffect(() => {
    if (!isInView) return;

    const duration = 1800;
    const startTime = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      const progress = Math.min(
        (now - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(eased * numericValue));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [isInView, numericValue]);

  const display = target.includes("K")
    ? `${count}K+`
    : target.includes("+")
      ? `${count}+`
      : count.toString();

  return (
    <div
      ref={ref}
      className="font-display text-4xl font-semibold tracking-tight text-[#244b3a] sm:text-5xl lg:text-6xl"
    >
      {display}
    </div>
  );
});

AnimatedCounter.displayName = "AnimatedCounter";

// ─── Homepage ─────────────────────────────────────────────────

const Index = () => {
  return (
    <div className="flex flex-col">

      {/* Hero */}
      <Hero />

      {/* Statistics */}
      <section className="border-y border-[#dedbd1] bg-[#f4f1e9] py-14 md:py-20">
        <div className="container mx-auto px-5 sm:px-8 lg:px-12">

          <div className="mb-10 flex flex-col gap-3 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#64816e]">
                Company at a glance
              </span>

              <h2 className="mt-3 font-display text-2xl font-semibold text-[#252b28] md:text-3xl">
                Our work in numbers.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-6 text-[#68716b]">
              A snapshot of the reach and impact behind our
              food manufacturing work.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-y-9 md:grid-cols-4 md:gap-y-0">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                viewport={{ once: true, amount: 0.3 }}
                className={`
                  flex flex-col justify-center
                  ${
                    index % 2 === 1
                      ? "border-l border-[#d8d5ca] pl-5 sm:pl-8"
                      : "pr-5 sm:pr-8"
                  }
                  ${
                    index >= 2
                      ? "border-t border-[#d8d5ca] pt-8 md:border-t-0 md:pt-0"
                      : ""
                  }
                  ${
                    index > 0
                      ? "md:border-l md:border-[#d8d5ca] md:pl-8 lg:pl-12"
                      : ""
                  }
                `}
              >
                <AnimatedCounter target={stat.value} />

                <p className="mt-3 max-w-[180px] text-[10px] font-semibold uppercase leading-relaxed tracking-[0.12em] text-[#68716b] sm:text-xs">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Who We Are */}
      <section className="overflow-hidden bg-[#fbfaf7] py-20 md:py-32">
        <div className="container mx-auto px-5 sm:px-8 lg:px-12">

          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

            {/* Company Introduction */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-9 bg-[#b99a52]" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#64816e]">
                  Who We Are
                </span>
              </div>

              <h2 className="max-w-2xl font-display text-3xl font-semibold leading-[1.13] tracking-tight text-[#252b28] sm:text-4xl lg:text-5xl">
                Building better food solutions for a changing Africa.
              </h2>

              <p className="mt-7 max-w-2xl text-base leading-8 text-[#626b65] md:text-lg">
                Mint &amp; Honey is a proudly South African food
                manufacturing company specialising in non-GMO
                fortified cereals, maize and soya products.
                We supply ingredients and food solutions to food
                manufacturers, NGOs and government feeding
                programmes.
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#737b75]">
                Our work brings together food manufacturing,
                nutritional needs and a commitment to supporting
                organisations working to strengthen food security
                across communities.
              </p>

              {/* Capabilities */}
              <div className="mt-10 border-t border-[#dedbd1]">
                {capabilities.map((item) => (
                  <div
                    key={item.number}
                    className="grid grid-cols-[36px_1fr] gap-4 border-b border-[#dedbd1] py-5 sm:grid-cols-[42px_1fr]"
                  >
                    <span className="pt-1 text-xs font-medium tracking-wider text-[#a28b55]">
                      {item.number}
                    </span>

                    <div>
                      <div className="flex items-center gap-2">
                        <item.icon className="h-4 w-4 text-[#64816e]" />

                        <h3 className="text-sm font-semibold text-[#29332d]">
                          {item.title}
                        </h3>
                      </div>

                      <p className="mt-2 text-sm leading-6 text-[#737b75]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <Button
                variant="mint"
                size="lg"
                className="mt-9"
                asChild
              >
                <Link to="/about">
                  Discover Our Story
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>

            {/* Company Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e6dc] sm:aspect-[5/4] lg:aspect-[4/5]">
                <img
                  src={Reception}
                  alt="Mint & Honey company reception"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="mt-5 flex items-start justify-between gap-5 border-t border-[#dedbd1] pt-5">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#64816e]">
                    Our identity
                  </span>

                  <p className="mt-2 font-display text-xl font-semibold text-[#29332d]">
                    Enriching Lives.
                  </p>
                </div>

                <p className="max-w-[190px] text-right text-xs leading-6 text-[#737b75]">
                  Proudly South African food manufacturing
                  with a focus on nutrition and quality.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Atlantis Facility */}
      <section className="relative overflow-hidden bg-[#17231e] py-20 md:py-32">

        <div className="absolute inset-0">
          <img
            src={facilityInside}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-20"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#101c17]/95 via-[#101c17]/85 to-[#101c17]/60" />
        </div>

        <div className="container relative mx-auto px-5 sm:px-8 lg:px-12">

          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-9 bg-[#d5ae59]" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#e3c77f]">
                  Major Milestone
                </span>
              </div>

              <h2 className="mb-7 max-w-xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                Our Atlantis facility is taking shape.
              </h2>

              <p className="mb-9 max-w-xl text-base leading-8 text-white/70">
                The Mint &amp; Honey Agro-Processing Facility
                in Atlantis Industrial, Western Cape represents
                our commitment to strengthening food security,
                supporting local agriculture and creating
                sustainable employment.
              </p>

              <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {[
                  "Farm-to-food approach",
                  "Maize & soya storage silos",
                  "Milling, extrusion & blending",
                  "Quality control laboratory",
                  "Export-ready infrastructure",
                  "Dedicated dispatch logistics",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 border-b border-white/15 pb-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d5ae59]" />

                    <span className="text-sm leading-6 text-white/75">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <Button
                variant="mint"
                className="mt-10"
                size="lg"
                asChild
              >
                <Link to="/about">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] overflow-hidden border border-white/10">
                <img
                  src={facilityInside}
                  alt="Aerial view of the Mint & Honey Atlantis facility"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="mt-4 flex justify-between gap-4 text-xs text-white/55">
                <span>Atlantis Industrial</span>
                <span>Western Cape, South Africa</span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#fbfaf7] py-20 md:py-32">
        <div className="container mx-auto px-5 sm:px-8 lg:px-12">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-14 max-w-2xl"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#64816e]">
              Testimonials
            </span>

            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-[#252b28] sm:text-4xl">
              Trusted by communities and organisations.
            </h2>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
                viewport={{ once: true }}
                className="border-t border-[#d8d5ca] pt-7"
              >
                <div className="mb-5 font-display text-5xl leading-none text-[#b99a52]">
                  “
                </div>

                <p className="min-h-[130px] text-sm leading-7 text-[#626b65]">
                  {testimonial.quote}
                </p>

                <div className="mt-7 border-t border-[#dedbd1] pt-5">
                  <p className="text-sm font-semibold text-[#29332d]">
                    {testimonial.author}
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#737b75]">
                    {testimonial.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Categories */}
      <section className="border-y border-[#dedbd1] bg-[#f4f1e9] py-16">
        <div className="container mx-auto px-5 sm:px-8 lg:px-12">

          <div className="mb-9 text-center">
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#64816e]">
              Our Network
            </span>

            <h2 className="mt-3 font-display text-2xl font-semibold text-[#29332d] md:text-3xl">
              Working across sectors.
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
            {[
              "Humanitarian organisations",
              "Food manufacturers",
              "Government programmes",
              "ECD centres",
              "Community initiatives",
            ].map((partner) => (
              <span
                key={partner}
                className="border-b border-[#b9b5a9] pb-2 text-sm font-medium text-[#59645c]"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Partners */}
      <section className="overflow-hidden bg-white py-16 md:py-24">
        <div className="container mx-auto px-5 sm:px-8 lg:px-12">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#64816e]">
              Our Network
            </span>

            <h2 className="mt-4 font-display text-2xl font-semibold text-[#29332d] md:text-3xl">
              Organisations in our ecosystem.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#737b75]">
              Organisations and institutions represented
              across our wider business ecosystem.
            </p>
          </motion.div>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-white to-transparent md:w-24" />

          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-white to-transparent md:w-24" />

          <div className="motion-safe:animate-scroll-right flex gap-8 py-4 [will-change:transform]">
            {[...trustedPartners, ...trustedPartners].map(
              (partner, index) => (
                <div
                  key={`${partner.name}-${index}`}
                  className="w-32 flex-shrink-0 md:w-40"
                >
                  <div className="flex h-24 items-center justify-center border border-[#e8e6df] bg-white p-5 transition-all duration-300 hover:border-[#b9c6bb]">
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      className="max-h-12 w-auto object-contain md:max-h-14"
                      loading="lazy"
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-[#fbfaf7] py-20 md:py-32">
        <div className="container mx-auto px-5 sm:px-8 lg:px-12">

          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="aspect-[4/3] overflow-hidden"
            >
              <img
                src={teamPhoto}
                alt="The Mint & Honey team"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#64816e]">
                Our Team
              </span>

              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-[#252b28] sm:text-4xl">
                A team dedicated to enriching lives.
              </h2>

              <p className="mt-7 text-base leading-8 text-[#626b65]">
                Our diverse and passionate team brings together
                expertise in food science, manufacturing,
                nutrition and community development to deliver
                products that make a difference.
              </p>

              <p className="mt-5 text-sm leading-7 text-[#737b75]">
                From our Atlantis facility to communities
                across Africa, we are committed to sustainable
                quality and the wellbeing of future generations.
              </p>

              <Button
                variant="mint-outline"
                size="lg"
                className="mt-9"
                asChild
              >
                <Link to="/about">
                  Meet the Team
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Partnership CTA */}
      <section className="relative overflow-hidden bg-[#244b3a] py-20 md:py-28">

        <div className="absolute inset-0 opacity-[0.08]">
          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white" />
          <div className="absolute -right-10 -top-20 h-80 w-80 rounded-full border border-white" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="container relative mx-auto px-5 text-center sm:px-8"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#e3c77f]">
            Let's Work Together
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
            Ready to build a stronger food future?
          </h2>

          <p className="mx-auto mb-9 mt-6 max-w-2xl text-base leading-8 text-white/75">
            Whether you are a food manufacturer, NGO,
            government department or feeding programme,
            let's discuss how our food solutions can support
            your requirements.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button variant="honey" size="xl" asChild>
              <Link to="/contact">
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              variant="outline"
              size="xl"
              className="border-white/40 bg-transparent text-white hover:bg-white hover:text-[#244b3a]"
              asChild
            >
              <Link to="/bulk-orders">
                Bulk Orders
              </Link>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* As Featured On */}
      <AsFeaturedOn />

      {/* LinkedIn Feed */}
      <LinkedInFeed />

      {/* Newsletter */}
      <Newsletter />

    </div>
  );
};

export default Index;
