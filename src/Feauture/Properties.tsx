
import { motion } from "motion/react";

import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { LuBed, LuBath, LuRuler } from "react-icons/lu";

type Property = {
  id: number;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  area: string;
  image: string;
  tag: string;
};

const featuredProperties: Property[] = [
  {
    id: 1,
    title: "The Grand Residence",
    location: "Gulshan, Dhaka",
    price: "৳ 2.45 Crore",
    beds: 4,
    baths: 3,
    area: "2,450 sqft",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
    tag: "Featured",
  },
  {
    id: 2,
    title: "Modern Urban Living",
    location: "Bashundhara, Dhaka",
    price: "৳ 1.25 Crore",
    beds: 3,
    baths: 2,
    area: "1,650 sqft",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000",
    tag: "Popular",
  },
  {
    id: 3,
    title: "The Hillside Residence",
    location: "Zindabazar, Sylhet",
    price: "৳ 1.75 Crore",
    beds: 3,
    baths: 3,
    area: "2,100 sqft",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000",
    tag: "New Listing",
  },
];

// Professional scroll reveal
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

// Sequential card reveal
const cardContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const Properties = () => {
  return (
    <section
      id="featured-properties"
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">

        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

          {/* Heading Content */}
          <motion.div
            variants={cardContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.25,
            }}
          >
            <motion.p
              variants={revealVariants}
              className="mb-4 text-xs font-semibold uppercase tracking-[2px] text-gray-400"
            >
              Exceptional Properties
            </motion.p>

            <motion.h2
              variants={revealVariants}
              className="font-serif text-4xl leading-tight text-[#202020] sm:text-5xl"
            >
              Spaces Worth
              <span className="block text-gray-400">
                Living In.
              </span>
            </motion.h2>

            <motion.p
              variants={revealVariants}
              className="mt-4 max-w-md text-sm leading-7 text-gray-500"
            >
              Explore a collection of distinctive properties
              selected for modern living and lasting value.
            </motion.p>
          </motion.div>

          {/* View All Link */}
          <motion.a
            href="#properties"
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
              duration: 0.7,
              ease: "easeOut",
              delay: 0.15,
            }}
            className="group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[1px] text-[#202020] transition-colors hover:text-gray-500"
          >
            Discover All Properties

            <FiArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </motion.a>
        </div>

        {/* Property Grid */}
        <motion.div
          className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={cardContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.12,
          }}
        >
          {featuredProperties.map((property) => (
            <motion.article
              key={property.id}
              variants={revealVariants}
              whileHover={{
                y: -5,
              }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
              className="group overflow-hidden bg-white shadow-[0_5px_30px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)]"
            >
              {/* Image */}
              <div className="relative h-[270px] overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute left-5 top-5 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[1px] text-[#202020]">
                  {property.tag}
                </span>

                <span className="absolute bottom-5 left-5 bg-[#202020] px-4 py-2 text-xs font-semibold text-white">
                  For Sale
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
                  <FiMapPin className="text-gray-500" size={15} />
                  {property.location}
                </div>

                <h3 className="mt-3 text-xl font-bold tracking-tight text-[#202020]">
                  {property.title}
                </h3>

                <p className="mt-4 text-xl font-bold text-[#202020]">
                  {property.price}
                </p>

                {/* Property Information */}
                <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-gray-100 pt-5 text-xs font-medium text-gray-500">
                  <span className="flex items-center gap-2">
                    <LuBed size={16} />
                    {property.beds} Beds
                  </span>

                  <span className="flex items-center gap-2">
                    <LuBath size={16} />
                    {property.baths} Baths
                  </span>

                  <span className="flex items-center gap-2">
                    <LuRuler size={16} />
                    {property.area}
                  </span>
                </div>

                {/* Details Link */}
                <button
                  type="button"
                  className="group/link mt-6 flex w-full items-center justify-between border-t border-gray-100 pt-5 text-xs font-bold uppercase tracking-[1px] text-[#202020] transition-colors hover:text-gray-500"
                >
                  Explore Property

                  <FiArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Properties;
