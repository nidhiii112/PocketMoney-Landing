import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function Action() {
  const id = "action-section";
  return (
    <section
      id={id}
      className="
      py-28
      bg-gradient-to-r
      from-blue-700
      via-indigo-600
      to-purple-600
      scroll-mt-20
      "
    >
      <div className="max-w-5xl mx-auto px-6 text-center">

        {/* Heading */}

        <h2 className="text-6xl lg:text-7xl font-bold text-white">
          Ready to Get Started?
        </h2>

        {/* Subtitle */}

        <p className="mt-8 text-2xl text-white/80">
          Join 10,000+ users simplifying their payments
          with PayEase.
        </p>

        {/* Buttons */}

        <div className="flex flex-wrap justify-center gap-6 mt-12">

          {/* Primary Button */}

          <Link to= "/contact">
          <button
            className="bg-white text-indigo-600 px-10 py-5 rounded-2xl font-semibold text-lg flex items-center gap-3 
            hover:scale-105 hover:shadow-[0_20px_50px_rgba(255,255,255,0.25)] transition-all duration-300"
          >
            Start Free Now
            <ArrowRight size={20} />
          </button>
          </Link>

          {/* Secondary Button */}



             <a 
               href="#services">
              <button className="border
            border-white/30
            text-white
            px-10
            py-5
            rounded-2xl
            font-semibold
            text-lg

            hover:bg-white/10
            hover:border-white/50

            transition-all
            duration-300">
                 View Services
              </button>
              </a>

        </div>

      </div>
    </section>
  );
}

export default Action;