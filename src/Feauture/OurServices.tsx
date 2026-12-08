
import { FiArrowUpRight } from "react-icons/fi";
import { motion } from "motion/react";

const services = [
  {
    id: 1,
    number: "01",
    title: "Find a place to call home.",
    category: "PROPERTY BUYING",
    description:
      "Looking for your next home? Browse apartments, houses and plots in locations that suit your everyday life.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Modern residential home interior",
    link: "#properties",
    linkText: "Explore properties",
  },
  {
    id: 2,
    number: "02",
    title: "Make the most of your property.",
    category: "PROPERTY SELLING",
    description:
      "Thinking about selling? We help present your property to potential buyers and guide you through the process.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Beautiful modern residential property",
    link: "#contact",
    linkText: "Talk to our team",
  },
  {
    id: 3,
    number: "03",
    title: "A better space for your next chapter.",
    category: "PROPERTY RENTING",
    description:
      "From a first apartment to a larger family home, find a rental that works for your needs and budget.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Contemporary home with elegant interiors",
    link: "#properties",
    linkText: "Find a rental",
  },
];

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

const cardContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const OurServices = () => {
  return (
    <section className="bg-white px-5 py-24 md:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 grid gap-6 md:grid-cols-2 md:items-end">

          <motion.div
            variants={cardContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.p
              variants={revealVariants}
              className="text-xs font-semibold tracking-[0.22em] text-[#A58B62]"
            >
              HOW WE CAN HELP
            </motion.p>

            <motion.h2
              variants={revealVariants}
              className="mt-5 max-w-xl font-serif text-4xl leading-[1.15] text-[#202522] sm:text-5xl lg:text-6xl"
            >
              The right move
              <span className="block text-[#A58B62]">
                starts here.
              </span>
            </motion.h2>
          </motion.div>

          <motion.p
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="max-w-md text-sm leading-7 text-gray-500 md:ml-auto md:text-base"
          >
            Every property journey is different. Whether you are
            looking for a home, planning to sell, or searching
            for a rental, we are here to help you take the next step.
          </motion.p>
        </div>

        {/* Services */}
        <motion.div
          variants={cardContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid gap-10 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <motion.article
              key={service.id}
              variants={revealVariants}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="group"
            >
              {/* Image */}
              <div className="relative overflow-hidden bg-[#F1F0EC]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  className="h-[270px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] sm:h-[320px]"
                />

                <span className="absolute left-5 top-5 bg-white px-3 py-2 text-[10px] font-semibold tracking-[0.16em] text-[#202522]">
                  {service.category}
                </span>
              </div>

              {/* Content */}
              <div className="border-b border-[#E9E7E1] pb-7 pt-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="mt-2 text-xs tracking-widest text-[#A58B62]">
                    {service.number}
                  </span>

                  <h3 className="max-w-sm flex-1 font-serif text-2xl leading-snug text-[#202522] sm:text-[28px]">
                    {service.title}
                  </h3>
                </div>

                <p className="mt-5 text-sm leading-7 text-gray-500">
                  {service.description}
                </p>

                <a
                  href={service.link}
                  className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-[#202522] transition-colors hover:text-[#A58B62]"
                >
                  {service.linkText}

                  <FiArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default OurServices;
