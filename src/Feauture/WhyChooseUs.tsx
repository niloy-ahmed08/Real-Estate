
import {
  FiShield,
  FiUsers,
  FiCheckCircle,
  FiHeadphones,
  FiArrowUpRight,
} from "react-icons/fi";

import { motion } from "motion/react";

const features = [
  {
    id: 1,
    number: "01",
    title: "Verified Properties",
    description:
      "Explore carefully verified properties with accurate information and reliable listings.",
    icon: FiShield,
  },
  {
    id: 2,
    number: "02",
    title: "Expert Guidance",
    description:
      "Get professional guidance to make confident decisions throughout your property journey.",
    icon: FiUsers,
  },
  {
    id: 3,
    number: "03",
    title: "Transparent Process",
    description:
      "Enjoy a clear and straightforward property experience without unnecessary complications.",
    icon: FiCheckCircle,
  },
  {
    id: 4,
    number: "04",
    title: "Dedicated Support",
    description:
      "Our team is here to help you find the right property and answer your questions.",
    icon: FiHeadphones,
  },
];

const textVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

const cardContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

const WhyChooseUs = () => {
  return (
    <section className="bg-[#03070493] px-5 py-24 text-white md:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* Section Introduction */}
          <motion.div
            variants={cardContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col items-start"
          >
            <motion.span
              variants={textVariants}
              className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#C5A46D]"
            >
              Why Choose Estora
            </motion.span>

            <motion.h2
              variants={textVariants}
              className="max-w-lg font-serif text-4xl leading-[1.2] tracking-tight sm:text-5xl lg:text-6xl"
            >
              More Than Just
              <span className="block text-[#C5A46D]">
                Finding a Property.
              </span>
            </motion.h2>

            <motion.p
              variants={textVariants}
              className="mt-7 max-w-md text-sm leading-7 text-white/60 md:text-base"
            >
              Finding the right property is an important decision.
              We make your journey easier with trusted listings,
              expert guidance, and a commitment to your satisfaction.
            </motion.p>

            <motion.a
              variants={textVariants}
              href="#properties"
              className="group mt-10 inline-flex items-center gap-3 border-b border-[#C5A46D] pb-2 text-sm font-medium text-white transition-colors hover:text-[#C5A46D]"
            >
              Explore Our Properties
              <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.a>

            <motion.div
              variants={textVariants}
              className="mt-16 hidden w-full border-t border-white/10 pt-8 sm:block"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                Our Commitment
              </p>

              <p className="mt-3 max-w-sm font-serif text-2xl leading-snug text-white/90">
                Your next chapter deserves the right address.
              </p>
            </motion.div>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            variants={cardContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2"
          >
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.id}
                  variants={cardVariants}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="group border-b border-white/10 py-8 transition-colors hover:bg-white/[0.03] sm:px-7 sm:py-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-widest text-[#C5A46D]">
                      {feature.number}
                    </span>

                    <Icon
                      size={23}
                      strokeWidth={1.4}
                      className="text-[#C5A46D] transition-transform duration-300 group-hover:-translate-y-1"
                    />
                  </div>

                  <h3 className="mt-9 font-serif text-2xl text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-4 max-w-xs text-sm leading-7 text-white/50">
                    {feature.description}
                  </p>

                  <div className="mt-7 h-px w-10 bg-[#C5A46D] transition-all duration-300 group-hover:w-20" />
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
