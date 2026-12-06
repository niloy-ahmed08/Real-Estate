
import { FiArrowUpRight, FiCheck } from "react-icons/fi";

const highlights = [
  "Carefully selected property listings",
  "Guidance from start to finish",
  "A clear and straightforward experience",
];

const Aboutus = () => {
  return (
    <section className="bg-[#E9EEE9] px-5 py-24 md:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

        {/* Image Side */}
        <div className="relative">
          <div className="overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
              alt="Modern residential home with elegant architecture"
              loading="lazy"
              className="h-[420px] w-full object-cover sm:h-[540px]"
            />
          </div>

          <div className="absolute -bottom-7 right-0 bg-[#263C32] px-7 py-6 text-white sm:-right-5 sm:px-9">
            <p className="font-serif text-3xl">ESTORA</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/60">
              A place to begin
            </p>
          </div>
        </div>

        {/* Content Side */}
        <div className="pt-4 lg:pt-0">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A58B62]">
            A Little About Us
          </span>

          <h2 className="mt-6 font-serif text-4xl leading-[1.2] text-[#202522] sm:text-5xl lg:text-6xl">
            Every home has
            <span className="block text-[#A58B62]">
              a story to tell.
            </span>
          </h2>

          <p className="mt-7 text-sm leading-8 text-gray-600 md:text-base">
            At ESTORA, we believe finding the right property
            should feel exciting, not overwhelming. A home is
            more than walls and rooms — it is where everyday
            moments become lasting memories.
          </p>

          <p className="mt-5 text-sm leading-8 text-gray-600 md:text-base">
            Our goal is to make buying, selling, and renting
            easier through thoughtful property selection,
            honest communication, and helpful guidance at
            every step.
          </p>

          {/* Highlights */}
          <div className="mt-8 space-y-4">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#263C32] text-white">
                  <FiCheck size={13} />
                </span>

                <p className="text-sm font-medium text-[#303A34]">
                  {item}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="group mt-10 inline-flex items-center gap-3 border-b border-[#263C32] pb-3 text-sm font-semibold text-[#263C32] transition-colors hover:text-[#A58B62]"
          >
            Get to Know Us
            <FiArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Aboutus;
