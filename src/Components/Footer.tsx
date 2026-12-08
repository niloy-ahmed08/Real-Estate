
import { Link } from "react-router";
import {
  FiArrowUpRight,
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiMapPin,
  FiPhone,
  FiMail,
} from "react-icons/fi";
import { motion } from "motion/react";

const quickLinks = [
  { label: "Home", to: "/home" },
  { label: "Properties", to: "/property" },
  { label: "About Us", to: "/aboutus" },
  { label: "Our Services", to: "/project" },
  { label: "Contact", to: "/contact" },
];

const services = [
  { label: "Buy a Property", to: "/properties" },
  { label: "Sell a Property", to: "/contact" },
  { label: "Rent a Property", to: "/properties" },
  { label: "Property Consultation", to: "/contact" },
];

const socialLinks = [
  { label: "Facebook", icon: FiFacebook, href: "#" },
  { label: "Instagram", icon: FiInstagram, href: "#" },
  { label: "LinkedIn", icon: FiLinkedin, href: "#" },
];

const revealVariants = {
  hidden: {
    opacity: 0,
    y: 22,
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

const footerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const Footer = () => {
  return (
    <footer className="overflow-hidden bg-[#171B18] px-5 text-white sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Main Footer */}
        <motion.div
          variants={footerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-10 border-b border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1fr] lg:gap-12 lg:py-14"
        >

          {/* Brand */}
          <motion.div variants={revealVariants}>
            <Link
              to="/"
              className="inline-block font-serif text-3xl tracking-wide"
            >
              ESTORA<span className="text-[#C5A46D]">.</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-white/50">
              Thoughtful property choices begin with the right
              guidance. Find a place that feels right with ESTORA.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center border border-white/15 text-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A46D] hover:text-[#C5A46D]"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={revealVariants}>
            <h3 className="text-sm font-semibold text-white">
              Explore
            </h3>

            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="inline-block text-sm text-white/50 transition-all duration-300 hover:translate-x-1 hover:text-[#C5A46D]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={revealVariants}>
            <h3 className="text-sm font-semibold text-white">
              Our Services
            </h3>

            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.label}>
                  <Link
                    to={service.to}
                    className="inline-block text-sm text-white/50 transition-all duration-300 hover:translate-x-1 hover:text-[#C5A46D]"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={revealVariants}>
            <h3 className="text-sm font-semibold text-white">
              Get in Touch
            </h3>

            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3">
                <FiMapPin
                  size={17}
                  className="mt-1 shrink-0 text-[#C5A46D]"
                />
                <p className="text-sm leading-6 text-white/50">
                  Dhaka, Bangladesh
                </p>
              </div>

              <div className="flex items-center gap-3">
                <FiPhone
                  size={17}
                  className="shrink-0 text-[#C5A46D]"
                />
                <a
                  href="tel:+8801XXXXXXXXX"
                  className="text-sm text-white/50 transition-colors hover:text-[#C5A46D]"
                >
                  +880 1XXX-XXXXXX
                </a>
              </div>

              <div className="flex items-center gap-3">
                <FiMail
                  size={17}
                  className="shrink-0 text-[#C5A46D]"
                />
                <a
                  href="mailto:hello@estora.com"
                  className="break-all text-sm text-white/50 transition-colors hover:text-[#C5A46D]"
                >
                  hello@estora.com
                </a>
              </div>
            </div>

            <Link
              to="/contact"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#C5A46D]"
            >
              Send an Inquiry
              <FiArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          variants={footerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <motion.p
            variants={revealVariants}
            className="text-xs text-white/35"
          >
            © {new Date().getFullYear()} ESTORA. All rights reserved.
          </motion.p>

          <motion.div
            variants={revealVariants}
            className="flex items-center gap-5"
          >
            <Link
              to="/privacy-policy"
              className="text-xs text-white/35 transition-colors hover:text-[#C5A46D]"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="text-xs text-white/35 transition-colors hover:text-[#C5A46D]"
            >
              Terms of Use
            </Link>
          </motion.div>
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;
