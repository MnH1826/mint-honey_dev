
import { Link } from "react-router-dom";
import { Heart, Users, School, Home, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import impactImage from "@/assets/impact-children.webp";
import communityImage from "@/assets/community-kitchen.webp";
import { motion } from "framer-motion";

const stats = [
  {
    value: "98K+",
    label: "Kids Fed Every Week Day",
    description: "Children receiving nutritious meals every day",
  },
  {
    value: "120+",
    label: "Partner Schools",
    description: "Educational institutions supported",
  },
  {
    value: "30+",
    label: "Years Experience",
    description: "Decades of community impact",
  },
];

const initiatives = [
  {
    icon: School,
    title: "School Feeding Programs",
    description:
      "We partner with schools across South Africa to provide nutritious meals that support learning and development. Well-nourished children are better able to focus, learn, and reach their full potential.",
    impact: "Supporting over 120 schools with daily nutritious meals",
  },
  {
    icon: Heart,
    title: "Community Feeding Schemes",
    description:
      "Our products supply community kitchens and feeding schemes that serve vulnerable populations, including the elderly, unemployed, and homeless individuals in need of nutritional support.",
    impact: "Providing essential nutrition to community kitchens nationwide",
  },
  {
    icon: Home,
    title: "Early Childhood Development",
    description:
      "We focus on the critical first 1,000 days of a child's life, providing fortified foods that support healthy brain development and physical growth during this crucial window.",
    impact: "Specialized nutrition for ECD centers and crèches",
  },
  {
    icon: Users,
    title: "Institutional Partnerships",
    description:
      "We work with hospitals, healthcare facilities, and government institutions to ensure patients and beneficiaries receive adequate nutrition during recovery and care.",
    impact: "Trusted supplier to healthcare and government facilities",
  },
];

const sdgs = [
  {
    number: 2,
    title: "Zero Hunger",
    description: "End hunger and ensure access to safe, nutritious food",
  },
  {
    number: 3,
    title: "Good Health",
    description: "Ensure healthy lives and promote well-being for all",
  },
  {
    number: 4,
    title: "Quality Education",
    description: "Nutrition supports better learning outcomes",
  },
  {
    number: 5,
    title: "Gender Equality",
    description: "Empowering women in food production and distribution",
  },
  {
    number: 12,
    title: "Responsible Consumption",
    description: "Sustainable production practices",
  },
  {
    number: 17,
    title: "Partnerships",
    description: "Collaborate for sustainable development",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

const Impact = () => {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-mint pb-12 pt-32 sm:pb-16 sm:pt-36 lg:pb-20 lg:pt-40">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="mx-auto max-w-4xl text-center"
          >
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/75 sm:text-sm">
              Our Impact
            </span>

            <h1 className="mx-auto mb-5 max-w-3xl font-display text-3xl font-bold leading-tight text-primary-foreground sm:text-4xl lg:text-5xl">
              Creating Lasting Impact Through Nutrition
            </h1>

            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-primary-foreground/90 sm:text-base lg:text-lg">
              Every product we create, every partnership we form, and every
              community we serve brings us closer to a South Africa free from
              hunger and malnutrition.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="bg-background py-10 sm:py-14 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl border border-border bg-card px-5 py-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:px-4 sm:py-8"
              >
                <div className="mb-2 font-display text-3xl font-bold text-mint sm:text-4xl lg:text-5xl">
                  {stat.value}
                </div>

                <h2 className="mb-2 text-base font-semibold text-foreground sm:text-lg">
                  {stat.label}
                </h2>

                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Child Nutrition */}
      <section className="bg-beige py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.18em] text-honey sm:text-sm">
                Our Focus
              </span>

              <h2 className="mb-4 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                Putting Child Nutrition First
              </h2>

              <p className="mb-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                In South Africa, 27% of children under 5 experience stunting
                due to malnutrition. This affects their physical and cognitive
                development, limiting their potential for life.
              </p>

              <p className="mb-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Our fortified products are specifically designed to address
                the nutritional gaps that lead to hidden hunger—deficiencies
                in essential vitamins and minerals that aren't immediately
                visible but have lasting effects.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl bg-background p-4 shadow-soft sm:p-5">
                  <div className="mb-1 font-display text-2xl font-bold text-mint sm:text-3xl">
                    27%
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    of children experience stunting
                  </p>
                </div>

                <div className="rounded-xl bg-background p-4 shadow-soft sm:p-5">
                  <div className="mb-1 font-display text-2xl font-bold text-honey sm:text-3xl">
                    1 in 4
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    children face food insecurity
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="overflow-hidden rounded-2xl"
            >
              <img
                src={impactImage}
                alt="Children enjoying nutritious meals"
                className="h-full max-h-[440px] w-full rounded-2xl object-cover shadow-elevated"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="bg-background py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-8 max-w-2xl sm:mb-10"
          >
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.18em] text-honey sm:text-sm">
              What We Do
            </span>

            <h2 className="mb-3 font-display text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
              Our Initiatives
            </h2>

            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Through strategic partnerships and targeted programs, we're
              making nutrition accessible to those who need it most.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {initiatives.map((initiative, index) => (
              <motion.div
                key={initiative.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-mint-light">
                  <initiative.icon className="h-5 w-5 text-mint" />
                </div>

                <h3 className="mb-2 font-display text-lg font-semibold text-foreground sm:text-xl">
                  {initiative.title}
                </h3>

                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  {initiative.description}
                </p>

                <div className="rounded-lg bg-honey-light px-3 py-2.5 text-xs font-medium leading-relaxed text-honey-dark sm:text-sm">
                  {initiative.impact}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Stories */}
      <section className="bg-beige py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="overflow-hidden rounded-2xl"
            >
              <img
                src={communityImage}
                alt="Community kitchen volunteers"
                className="h-full max-h-[400px] w-full rounded-2xl object-cover shadow-elevated"
                loading="lazy"
              />
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.18em] text-honey sm:text-sm">
                Community Voices
              </span>

              <h2 className="mb-5 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                Stories from Our Communities
              </h2>

              <blockquote className="border-l-4 border-mint pl-5 text-base italic leading-relaxed text-muted-foreground sm:text-lg">
                "Since Mint & Honey products became part of our feeding
                program, we've seen remarkable improvements in the children's
                energy levels and focus. The fortified cereals have made a
                real difference."
              </blockquote>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sustainable Development Goals */}
      <section className="bg-background py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-8 max-w-2xl sm:mb-10"
          >
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.18em] text-honey sm:text-sm">
              Global Commitments
            </span>

            <h2 className="mb-3 font-display text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
              UN Sustainable Development Goals
            </h2>

            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Our work directly contributes to achieving these global goals,
              creating a more sustainable and equitable future.
            </p>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sdgs.map((sdg, index) => (
              <motion.div
                key={sdg.number}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:shadow-card sm:p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint font-display text-lg font-bold text-primary-foreground">
                  {sdg.number}
                </div>

                <div>
                  <h3 className="mb-1 font-semibold text-foreground">
                    {sdg.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {sdg.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-honey py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 text-center sm:px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mx-auto max-w-2xl"
          >
            <h2 className="mb-3 font-display text-2xl font-bold text-secondary-foreground sm:text-3xl lg:text-4xl">
              Join Us in Making a Difference
            </h2>

            <p className="mx-auto mb-6 max-w-xl text-sm leading-relaxed text-secondary-foreground/80 sm:text-base">
              Whether you're an organization looking to partner or an
              individual wanting to support our mission, we'd love to hear
              from you.
            </p>

            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button variant="default" size="lg" asChild>
                <Link to="/contact">
                  Get In Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-honey"
                asChild
              >
                <Link to="/bulk-orders">Become a Partner</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Impact;
