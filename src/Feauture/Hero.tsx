
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import {
  FiArrowUpRight,
  FiSearch,
  FiMapPin,
  FiChevronDown,
  FiCheck,
  FiX,
} from "react-icons/fi";

import {
  LuBed,
  LuBath,
  LuRuler,
} from "react-icons/lu";

type Property = {
  id: number;
  title: string;
  location: string;
  type: string;
  price: number;
  priceLabel: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  image: string;
  status: string;
  description: string;
};

type DropdownOption = {
  label: string;
  value: string;
};

const properties: Property[] = [
  {
    id: 1,
    title: "The Residence at Gulshan",
    location: "Dhaka",
    type: "Apartment",
    price: 18500000,
    priceLabel: "৳ 1.85 Crore",
    bedrooms: 3,
    bathrooms: 3,
    area: "1,850 sqft",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
    status: "For Sale",
    description:
      "A premium residential apartment featuring elegant interiors, spacious living areas, modern facilities and beautiful architectural design.",
  },
  {
    id: 2,
    title: "Modern Family Apartment",
    location: "Dhaka",
    type: "Apartment",
    price: 9500000,
    priceLabel: "৳ 95 Lac",
    bedrooms: 3,
    bathrooms: 2,
    area: "1,450 sqft",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000",
    status: "For Sale",
    description:
      "A thoughtfully designed family apartment with comfortable bedrooms, a functional kitchen and a welcoming living space.",
  },
  {
    id: 3,
    title: "Contemporary Living House",
    location: "Chattogram",
    type: "House",
    price: 25000000,
    priceLabel: "৳ 2.5 Crore",
    bedrooms: 4,
    bathrooms: 4,
    area: "2,800 sqft",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000",
    status: "For Sale",
    description:
      "An exclusive contemporary house with generous living spaces, modern architecture and premium residential facilities.",
  },
  {
    id: 4,
    title: "Premium City Apartment",
    location: "Sylhet",
    type: "Apartment",
    price: 7500000,
    priceLabel: "৳ 75 Lac",
    bedrooms: 2,
    bathrooms: 2,
    area: "1,200 sqft",
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1000",
    status: "For Sale",
    description:
      "A stylish city apartment with a practical floor plan, comfortable interiors and convenient access to everyday facilities.",
  },
  {
    id: 5,
    title: "Residential Land",
    location: "Rajshahi",
    type: "Land",
    price: 4500000,
    priceLabel: "৳ 45 Lac",
    bedrooms: 0,
    bathrooms: 0,
    area: "5 Katha",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000",
    status: "For Sale",
    description:
      "A residential land opportunity suitable for building a private home or making a long-term property investment.",
  },
  {
    id: 6,
    title: "Exclusive Commercial Space",
    location: "Dhaka",
    type: "Commercial",
    price: 42000000,
    priceLabel: "৳ 4.2 Crore",
    bedrooms: 0,
    bathrooms: 2,
    area: "3,200 sqft",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000",
    status: "For Sale",
    description:
      "A spacious commercial property suitable for offices, business operations and professional establishments.",
  },
];

const locationOptions: DropdownOption[] = [
  { label: "All Locations", value: "All Locations" },
  { label: "Dhaka", value: "Dhaka" },
  { label: "Chattogram", value: "Chattogram" },
  { label: "Sylhet", value: "Sylhet" },
  { label: "Rajshahi", value: "Rajshahi" },
];

const typeOptions: DropdownOption[] = [
  { label: "All Property Types", value: "All Types" },
  { label: "Apartment", value: "Apartment" },
  { label: "House", value: "House" },
  { label: "Land", value: "Land" },
  { label: "Commercial", value: "Commercial" },
];

const budgetOptions: DropdownOption[] = [
  { label: "Any Budget", value: "0" },
  { label: "Under 50 Lac", value: "5000000" },
  { label: "Under 1 Crore", value: "10000000" },
  { label: "Under 2 Crore", value: "20000000" },
  { label: "Under 5 Crore", value: "50000000" },
];

// Scroll reveal animation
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

// Stagger animation for property cards
const cardContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const CustomDropdown = ({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption =
    options.find((option) => option.value === value) || options[0];

  return (
    <div className="relative w-full">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[1.6px] text-[#89877f]">
        {label}
      </p>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between gap-2 text-left text-sm font-bold text-[#292a27] outline-none"
      >
        <span className="truncate">{selectedOption.label}</span>

        <FiChevronDown
          className={`shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close dropdown"
              className="fixed inset-0 z-20 cursor-default"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              className="absolute left-0 top-[calc(100%+18px)] z-30 max-h-60 w-full min-w-[190px] overflow-y-auto border border-[#e8e5de] bg-white py-2 shadow-xl"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
            >
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-[#55564f] transition-colors hover:bg-[#f7f5f0] hover:text-[#292a27]"
                >
                  <span>{option.label}</span>

                  {value === option.value && (
                    <FiCheck className="text-[#a88a61]" />
                  )}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const Hero = () => {
  const [location, setLocation] = useState("All Locations");
  const [propertyType, setPropertyType] = useState("All Types");
  const [budget, setBudget] = useState("0");

  const [hasSearched, setHasSearched] = useState(false);
  const [expandedProperty, setExpandedProperty] = useState<number | null>(
    null
  );

  const filteredProperties = properties.filter((property) => {
    const matchesLocation =
      location === "All Locations" || property.location === location;

    const matchesType =
      propertyType === "All Types" || property.type === propertyType;

    const matchesBudget =
      budget === "0" || property.price <= Number(budget);

    return matchesLocation && matchesType && matchesBudget;
  });

  const handleSearch = () => {
    setHasSearched(true);
    setExpandedProperty(null);

    document.getElementById("properties")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleReset = () => {
    setLocation("All Locations");
    setPropertyType("All Types");
    setBudget("0");
    setHasSearched(false);
    setExpandedProperty(null);
  };

  return (
    <section className="bg-[#f7f5f0]">
      {/* Hero Section */}
      <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-12 sm:px-8 lg:px-16 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* Left Content */}
          <motion.div
            className="order-2 lg:order-1"
            variants={cardContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div
              variants={revealVariants}
              className="mb-7 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[#a88a61]" />

              <span className="text-[11px] font-bold uppercase tracking-[2.5px] text-[#a88a61]">
                Find Your Place
              </span>
            </motion.div>

            <motion.h1
              variants={revealVariants}
              className="max-w-[650px] font-serif text-5xl leading-[1.08] tracking-[-1px] text-[#292a27] sm:text-6xl lg:text-[76px]"
            >
              Discover a Place
              <span className="mt-2 block text-[#a88a61]">
                Worth Calling Home.
              </span>
            </motion.h1>

            <motion.p
              variants={revealVariants}
              className="mt-7 max-w-[470px] text-sm font-medium leading-8 text-[#77776f] sm:text-base"
            >
              Explore thoughtfully selected properties and find a space
              that reflects your lifestyle, ambition and vision of home.
            </motion.p>

            <motion.div
              variants={revealVariants}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <a
                href="#properties"
                className="inline-flex items-center gap-4 bg-[#292a27] px-7 py-4 text-xs font-bold uppercase tracking-[1.5px] text-white transition-colors hover:bg-[#a88a61]"
              >
                Explore Properties
                <FiArrowUpRight size={17} />
              </a>

              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <img
                    src="https://i.pravatar.cc/80?img=12"
                    alt="Client"
                    className="h-9 w-9 rounded-full border-2 border-[#f7f5f0]"
                  />

                  <img
                    src="https://i.pravatar.cc/80?img=32"
                    alt="Client"
                    className="h-9 w-9 rounded-full border-2 border-[#f7f5f0]"
                  />

                  <img
                    src="https://i.pravatar.cc/80?img=47"
                    alt="Client"
                    className="h-9 w-9 rounded-full border-2 border-[#f7f5f0]"
                  />
                </div>

                <div>
                  <p className="text-sm font-bold text-[#292a27]">
                    500+ Clients
                  </p>

                  <p className="text-[11px] font-medium text-[#89877f]">
                    Trusted property partner
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            className="relative order-1 lg:order-2"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
          >
            <div className="relative h-[370px] overflow-hidden sm:h-[480px] lg:h-[590px]">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400"
                alt="Luxury modern architecture"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

              <div className="absolute bottom-7 left-7 text-white">
                <p className="text-[10px] font-bold uppercase tracking-[2px]">
                  Featured Residence
                </p>

                <h2 className="mt-2 font-serif text-3xl">
                  Modern Living
                </h2>

                <p className="mt-1 flex items-center gap-2 text-xs font-medium text-white/90">
                  <FiMapPin />
                  Gulshan, Dhaka
                </p>
              </div>
            </div>

            <motion.div
              className="absolute -bottom-5 right-5 bg-white px-6 py-4 shadow-xl sm:right-8 sm:px-8"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#89877f]">
                Exclusive Collection
              </p>

              <p className="mt-1 font-serif text-2xl text-[#292a27]">
                2026
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Property Search */}
        <motion.div
          className="relative z-10 mt-20 bg-white p-6 shadow-[0_15px_60px_rgba(41,42,39,0.07)] sm:p-8 lg:mt-24"
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="mb-7">
            <h2 className="text-xl font-bold tracking-[-0.5px] text-[#292a27]">
              Find Your Property
            </h2>

            <p className="mt-2 text-sm font-medium text-[#77776f]">
              Discover properties that match your lifestyle and budget.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end lg:gap-7">
            <div className="border-b border-[#e8e5de] pb-4">
              <CustomDropdown
                label="Location"
                value={location}
                options={locationOptions}
                onChange={setLocation}
              />
            </div>

            <div className="border-b border-[#e8e5de] pb-4">
              <CustomDropdown
                label="Property Type"
                value={propertyType}
                options={typeOptions}
                onChange={setPropertyType}
              />
            </div>

            <div className="border-b border-[#e8e5de] pb-4">
              <CustomDropdown
                label="Your Budget"
                value={budget}
                options={budgetOptions}
                onChange={setBudget}
              />
            </div>

            <button
              type="button"
              onClick={handleSearch}
              className="flex h-[52px] items-center justify-center gap-3 bg-[#292a27] px-8 text-xs font-bold uppercase tracking-[1.5px] text-white transition-colors hover:bg-[#a88a61]"
            >
              <FiSearch size={16} />
              Search
            </button>
          </div>
        </motion.div>
      </div>

      {/* Available Properties / Search Results */}
      <div
        id="properties"
        className="scroll-mt-24 mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-16"
      >
        <motion.div
          className="mb-9 flex flex-wrap items-end justify-between gap-5 border-b border-[#e5e1d8] pb-6"
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#a88a61]">
              {hasSearched ? "Your Search" : "Explore Our Collection"}
            </p>

            <h2 className="font-serif text-3xl text-[#292a27] sm:text-4xl">
              {hasSearched ? "Search Results" : "Available Properties"}
            </h2>

            <p className="mt-2 text-sm font-medium text-[#89877f]">
              {filteredProperties.length} properties found
            </p>
          </div>

          {hasSearched && (
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-[1px] text-[#77776f] transition-colors hover:text-[#a88a61]"
            >
              <FiX size={15} />
              Reset Search
            </button>
          )}
        </motion.div>

        <AnimatePresence mode="wait">
          {filteredProperties.length > 0 ? (
            <motion.div
              key={`${location}-${propertyType}-${budget}-${hasSearched}`}
              className="grid gap-7 md:grid-cols-2 lg:grid-cols-3"
              variants={cardContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {filteredProperties.map((property) => (
                <motion.article
                  key={property.id}
                  variants={revealVariants}
                  className="group bg-white"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative h-[260px] overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <span className="absolute left-5 top-5 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[1px] text-[#292a27]">
                      {property.status}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="mb-4 flex items-center gap-2 text-xs font-medium text-[#89877f]">
                      <FiMapPin className="text-[#a88a61]" />
                      {property.location}, Bangladesh
                    </div>

                    <h3 className="text-lg font-bold tracking-[-0.4px] text-[#292a27]">
                      {property.title}
                    </h3>

                    <p className="mt-3 text-xl font-bold tracking-[-0.5px] text-[#a88a61]">
                      {property.priceLabel}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-5 border-y border-[#eeeae2] py-4 text-xs font-medium text-[#77776f]">
                      {property.bedrooms > 0 && (
                        <span className="flex items-center gap-2">
                          <LuBed size={16} />
                          {property.bedrooms} Beds
                        </span>
                      )}

                      {property.bathrooms > 0 && (
                        <span className="flex items-center gap-2">
                          <LuBath size={16} />
                          {property.bathrooms} Baths
                        </span>
                      )}

                      <span className="flex items-center gap-2">
                        <LuRuler size={16} />
                        {property.area}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedProperty(
                          expandedProperty === property.id
                            ? null
                            : property.id
                        )
                      }
                      className="mt-5 flex w-full items-center justify-between text-xs font-bold uppercase tracking-[1px] text-[#292a27] transition-colors hover:text-[#a88a61]"
                    >
                      {expandedProperty === property.id
                        ? "Hide Details"
                        : "View Details"}

                      <FiArrowUpRight size={17} />
                    </button>

                    <AnimatePresence initial={false}>
                      {expandedProperty === property.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: 0.35,
                            ease: "easeInOut",
                          }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 border-t border-[#eeeae2] pt-5">
                            <p className="text-sm font-medium leading-7 text-[#77776f]">
                              {property.description}
                            </p>

                            <div className="mt-4 space-y-2 text-xs font-medium text-[#77776f]">
                              <p>
                                <strong className="font-bold text-[#292a27]">
                                  Property Type:
                                </strong>{" "}
                                {property.type}
                              </p>

                              <p>
                                <strong className="font-bold text-[#292a27]">
                                  Location:
                                </strong>{" "}
                                {property.location}, Bangladesh
                              </p>

                              <p>
                                <strong className="font-bold text-[#292a27]">
                                  Area:
                                </strong>{" "}
                                {property.area}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="no-properties"
              variants={revealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="bg-white px-5 py-16 text-center"
            >
              <FiSearch className="mx-auto text-3xl text-[#a88a61]" />

              <h3 className="mt-5 font-serif text-2xl font-bold text-[#292a27]">
                No Properties Found
              </h3>

              <p className="mt-3 text-sm font-medium text-[#89877f]">
                No properties match your selected filters. Try changing your
                location, property type or budget.
              </p>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 bg-[#292a27] px-6 py-3 text-xs font-bold uppercase tracking-[1px] text-white transition-colors hover:bg-[#a88a61]"
              >
                Show All Properties
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Hero;
