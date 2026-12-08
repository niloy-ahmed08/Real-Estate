
import { motion } from "motion/react";

import { FiArrowUpRight, FiCheck } from "react-icons/fi";

const highlights = [
  "Carefully selected property listings",
  "Guidance from start to finish",
  "A clear and straightforward experience",
];

// Common scroll reveal animation
const revealVariants = {
  hidden: {
    opacity: 0,
    y: 24,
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

// Stagger animation
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const Aboutus = () => {
  return (
    <section
      id="about"
      className="overflow-hidden bg-[#E9EEE9] px-5 py-24 md:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

        {/* Image Side */}
        <motion.div
          className="relative"
          initial={{
            opacity: 0,
            x: -35,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.85,
            ease: "easeOut",
          }}
        >
          <div className="overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
              alt="Modern residential home with elegant architecture"
              loading="lazy"
              className="h-[420px] w-full object-cover transition-transform duration-700 hover:scale-[1.02] sm:h-[540px]"
            />
          </div>

          {/* ESTORA Badge */}
          <motion.div
            className="absolute -bottom-7 right-0 bg-[#263C32] px-7 py-6 text-white sm:-right-5 sm:px-9"
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.65,
              delay: 0.2,
              ease: "easeOut",
            }}
          >
            <p className="font-serif text-3xl">
              ESTORA
            </p>

            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/60">
              A place to begin
            </p>
          </motion.div>
        </motion.div>

        {/* Content Side */}
        <motion.div
          className="pt-4 lg:pt-0"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          {/* Eyebrow */}
          <motion.span
            variants={revealVariants}
            className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#A58B62]"
          >
            A Little About Us
          </motion.span>

          {/* Heading */}
          <motion.h2
            variants={revealVariants}
            className="mt-6 font-serif text-4xl leading-[1.2] text-[#202522] sm:text-5xl lg:text-6xl"
          >
            Every home has
            <span className="block text-[#A58B62]">
              a story to tell.
            </span>
          </motion.h2>

          {/* First Paragraph */}
          <motion.p
            variants={revealVariants}
            className="mt-7 text-sm leading-8 text-gray-600 md:text-base"
          >
            At ESTORA, we believe finding the right property
            should feel exciting, not overwhelming. A home is
            more than walls and rooms — it is where everyday
            moments become lasting memories.
          </motion.p>

          {/* Second Paragraph */}
          <motion.p
            variants={revealVariants}
            className="mt-5 text-sm leading-8 text-gray-600 md:text-base"
          >
            Our goal is to make buying, selling, and renting
            easier through thoughtful property selection,
            honest communication, and helpful guidance at
            every step.
          </motion.p>

          {/* Highlights */}
          <motion.div
            variants={containerVariants}
            className="mt-8 space-y-4"
          >
            {highlights.map((item) => (
              <motion.div
                key={item}
                variants={revealVariants}
                className="flex items-center gap-3"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#263C32] text-white">
                  <FiCheck size={13} />
                </span>

                <p className="text-sm font-medium text-[#303A34]">
                  {item}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div variants={revealVariants}>
            <a
              href="#contact"
              className="group mt-10 inline-flex items-center gap-3 border-b border-[#263C32] pb-3 text-sm font-semibold text-[#263C32] transition-colors duration-300 hover:text-[#A58B62]"
            >
              Get to Know Us

              <FiArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Aboutus;
