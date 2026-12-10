
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useReducedMotion } from "framer-motion";
import facilityImage from "@/assets/facility_outdoor_2.webp";

const heroDetails = [
  "Fortified cereals",
  "Maize & soya products",
  "Bulk & institutional supply",
];

export const Hero = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#17231e] text-white lg:min-h-[min(900px,100svh)]">

      {/* Background Photography */}
      <div className="absolute inset-0 -z-20">
        <img
          src={facilityImage}
          alt="Aerial view of the Mint & Honey manufacturing facility in Atlantis"
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Image Treatment */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101c17]/95 via-[#101c17]/75 to-[#101c17]/15" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101c17]/80 via-transparent to-black/10" />

      {/* Main Hero Content */}
      <div className="container relative mx-auto flex flex-1 w-full flex-col justify-center px-5 pb-10 pt-28 sm:px-8 sm:pb-12 sm:pt-36 lg:px-12 lg:pb-36">

        <motion.div
          initial={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 24 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.8,
            ease: "easeOut",
          }}
          className="max-w-4xl"
        >

          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-3 sm:mb-8">
            <span className="h-px w-8 bg-[#d5ae59] sm:w-10" />

            <span className="max-w-[260px] text-[10px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-[#e3c77f] sm:max-w-none sm:text-xs sm:tracking-[0.24em]">
              Proudly South African · Food Manufacturing
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-[clamp(2.65rem,8vw,4.5rem)] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:max-w-none lg:text-7xl xl:text-[88px]">

            <span className="block lg:whitespace-nowrap">
              Manufacturing quality.
            </span>

            <span className="mt-1 block text-[#e3c77f] lg:whitespace-nowrap">
              Nourishing communities.
            </span>

          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/80 sm:mt-8 sm:text-lg sm:leading-8">
            We manufacture fortified cereals, maize and soya
            products for food manufacturers, institutions and
            organizations working to strengthen nutrition and
            food security.
          </p>

          {/* Call To Action */}
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">

            <Button
              variant="mint"
              size="xl"
              className="min-h-14 w-full px-7 sm:w-auto"
              asChild
            >
              <Link to="/products">
                Explore our products
                <ArrowRight className="ml-3 h-5 w-5" />
              </Link>
            </Button>

            <Button
              variant="outline"
              size="xl"
              className="min-h-14 w-full border-white/50 bg-white/5 px-7 text-white hover:bg-white hover:text-[#17231e] sm:w-auto"
              asChild
            >
              <Link to="/bulk-orders">
                Institutional & bulk supply
              </Link>
            </Button>

          </div>
        </motion.div>

        {/* Manufacturing Location: Desktop Only */}
        <div className="absolute bottom-28 right-6 hidden max-w-[220px] border-l border-[#e3c77f]/70 pl-5 lg:block lg:right-12">

          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e3c77f]">
            Our manufacturing base
          </p>

          <p className="mt-2 text-lg font-medium">
            Atlantis
          </p>

          <p className="text-sm text-white/60">
            Western Cape, South Africa
          </p>

        </div>
      </div>

      {/* Product & Supply Information Strip */}
      <div className="relative border-t border-white/20 bg-[#101c17]/75 backdrop-blur-sm lg:absolute lg:inset-x-0 lg:bottom-0">

        <div className="container mx-auto grid grid-cols-2 gap-x-3 gap-y-3 px-5 py-4 sm:grid-cols-3 sm:px-8 sm:py-5 lg:px-12">

          {heroDetails.map((item, index) => (
            <div
              key={item}
              className={`flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-white/75 sm:text-xs sm:tracking-[0.12em] ${
                index === 2 ? "col-span-2 sm:col-span-1" : ""
              } ${
                index > 0
                  ? "sm:border-l sm:border-white/20 sm:pl-6"
                  : ""
              }`}
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#d5ae59]" />
              {item}
            </div>
          ))}

        </div>
      </div>

    </section>
  );
};

export default Hero;
