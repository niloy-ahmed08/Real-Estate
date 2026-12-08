
import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  FiArrowUpRight,
  FiMapPin,
  FiPhone,
  FiMail,
} from "react-icons/fi";
import { motion } from "motion/react";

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

const contactContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Property Inquiry - ${formData.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Interested In: ${formData.interest}

Message:
${formData.message}`
    );

    window.location.href = `mailto:hello@estora.com?subject=${subject}&body=${body}`;
  };

  const contactDetails = [
    {
      icon: FiMail,
      label: "Email Address",
      value: "hello@estora.com",
    },
    {
      icon: FiPhone,
      label: "Phone Number",
      value: "+880 1XXX-XXXXXX",
    },
    {
      icon: FiMapPin,
      label: "Our Location",
      value: "Dhaka, Bangladesh",
    },
  ];

  return (
    <section
      id="contact"
      className="overflow-hidden bg-[#263C32] px-5 py-16 text-white sm:px-8 md:py-20 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <motion.div
          variants={contactContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10 max-w-2xl md:mb-12"
        >
          <motion.span
            variants={revealVariants}
            className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C5A46D]"
          >
            Contact ESTORA
          </motion.span>

          <motion.h2
            variants={revealVariants}
            className="mt-4 font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl"
          >
            Let's find the right
            <span className="text-[#C5A46D]"> place for you.</span>
          </motion.h2>

          <motion.p
            variants={revealVariants}
            className="mt-4 max-w-xl text-sm leading-7 text-white/60"
          >
            Whether you're buying, selling, or renting, tell us
            what you have in mind. Our team is ready to help.
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

          {/* Contact Details */}
          <motion.div
            variants={contactContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:pt-3"
          >
            <motion.h3
              variants={revealVariants}
              className="font-serif text-2xl"
            >
              We'd love to hear from you.
            </motion.h3>

            <motion.p
              variants={revealVariants}
              className="mt-3 max-w-sm text-sm leading-7 text-white/50"
            >
              Have a question about a property or need help
              getting started? Reach out to us.
            </motion.p>

            <div className="mt-8 space-y-6">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    variants={revealVariants}
                    className="group flex items-center gap-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-[#C5A46D] transition-all duration-300 group-hover:border-[#C5A46D] group-hover:bg-white/5">
                      <Icon size={18} strokeWidth={1.5} />
                    </div>

                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-white/40">
                        {item.label}
                      </p>

                      <p className="mt-1 text-sm font-medium text-white/90 transition-colors duration-300 group-hover:text-[#C5A46D]">
                        {item.value}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              variants={revealVariants}
              className="mt-9 border-t border-white/15 pt-6"
            >
              <p className="font-serif text-xl text-white/90">
                A better property journey starts with a conversation.
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="bg-white p-5 text-[#202522] shadow-xl shadow-black/5 sm:p-8 lg:p-9"
          >
            <div className="mb-7">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A58B62]">
                Send an Inquiry
              </span>

              <h3 className="mt-2 font-serif text-2xl sm:text-3xl">
                How can we help?
              </h3>
            </div>

            <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">

              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-semibold text-gray-600"
                >
                  Full Name *
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full border border-[#E7E7E2] bg-[#FAFAF8] px-3 py-3 text-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#A58B62] focus:bg-white focus:ring-2 focus:ring-[#A58B62]/10"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-semibold text-gray-600"
                >
                  Email Address *
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full border border-[#E7E7E2] bg-[#FAFAF8] px-3 py-3 text-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#A58B62] focus:bg-white focus:ring-2 focus:ring-[#A58B62]/10"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-2 block text-xs font-semibold text-gray-600"
                >
                  Phone Number
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+880"
                  className="w-full border border-[#E7E7E2] bg-[#FAFAF8] px-3 py-3 text-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#A58B62] focus:bg-white focus:ring-2 focus:ring-[#A58B62]/10"
                />
              </div>

              {/* Interest */}
              <div>
                <label
                  htmlFor="contact-interest"
                  className="mb-2 block text-xs font-semibold text-gray-600"
                >
                  Interested In *
                </label>

                <select
                  id="contact-interest"
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  required
                  className="w-full border border-[#E7E7E2] bg-[#FAFAF8] px-3 py-3 text-sm text-gray-600 outline-none transition-all duration-300 focus:border-[#A58B62] focus:bg-white focus:ring-2 focus:ring-[#A58B62]/10"
                >
                  <option value="">Select service</option>
                  <option value="Buying">Buying a Property</option>
                  <option value="Selling">Selling a Property</option>
                  <option value="Renting">Renting a Property</option>
                  <option value="Other">Other Inquiry</option>
                </select>
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold text-gray-600"
                >
                  Your Message *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Tell us what you're looking for..."
                  required
                  className="w-full resize-none border border-[#E7E7E2] bg-[#FAFAF8] px-3 py-3 text-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#A58B62] focus:bg-white focus:ring-2 focus:ring-[#A58B62]/10"
                />
              </div>
            </div>

            <button
              type="submit"
              className="group mt-6 inline-flex w-full items-center justify-center gap-3 bg-[#263C32] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#A58B62]"
            >
              Send Your Inquiry

              <FiArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>

            <p className="mt-3 text-center text-[11px] text-gray-400">
              We'll use your details only to respond to your inquiry.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
