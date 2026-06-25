import {
  ShieldCheck,
  Zap,
  Users,
  Target,
  Eye,
  HeartHandshake,
} from "lucide-react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useState, useEffect } from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";


function Counter({ end, suffix = "", duration = 2000 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        start = end;
        clearInterval(timer);
      }

      setCount(start);
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {Number.isInteger(end)
        ? Math.floor(count)
        : count.toFixed(1)}
      {suffix}
    </span>
  );
}

function AboutUs() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* HERO */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-24 text-center text-white">

        <h1 className="text-3xl md:text-5xl font-bold">
          About Us
        </h1>

        <p className="mt-4 text-lg text-white/80 max-w-3xl mx-auto">
          Simplifying digital payments with secure, fast,
          and reliable financial services for everyone.
        </p>

      </section>

      {/* WHO WE ARE */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>

            <p className="text-purple-600 font-semibold uppercase tracking-widest">
              Who We Are
            </p>

            <h2 className="text-5xl font-bold text-slate-900 mt-4">
              Building the Future of Digital Payments
            </h2>

            <p className="mt-8 text-lg text-slate-600 leading-8">
              PocketMoney is a modern digital payment platform
              designed to make recharges, bill payments,
              wallet transactions, and financial services
              simple and accessible.
            </p>

            <p className="mt-6 text-lg text-slate-600 leading-8">
              Our goal is to provide a secure and seamless
              experience for individuals and businesses
              through innovative payment solutions.
            </p>

          </div>

          <div className="bg-white rounded-[40px] p-10 shadow-lg">

            <div className="space-y-8">

              <motion.div
              whileHover={{
                x: 8,
                scale: 1.02,
              }}
              transition={{
                duration: 0.3,
              }}
              className="flex gap-5 group cursor-pointer"
            >

               <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                {/* Glow */}
                <div className="absolute inset-0 bg-indigo-400 blur-2xl opacity-30 rounded-full" />

                {/* Icon Container */}
                <div className="relative w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center">
                  <ShieldCheck
                    size={30}
                    className="text-indigo-600"
                  />
                </div>
              </motion.div>

                <div>
                  <h3 className="font-bold text-xl group-hover:text-indigo-600 transition-colors">
                    Secure Payments
                  </h3>

                  <p className="text-slate-500 mt-2 group-hover:text-slate-700 transition-colors">
                    Bank-grade security for every transaction.
                  </p>
                </div>

              </motion.div>

              <motion.div
              whileHover={{
                x: 8,
                scale: 1.02,
              }}
              transition={{
                duration: 0.3,
              }}
              className="flex gap-5 group cursor-pointer"
            >

              <motion.div
              animate={{
                scale: [1, 1.12, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative"
              >
                <div className="absolute inset-0 bg-yellow-400 blur-2xl opacity-30 rounded-full" />

                <div className="relative w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center">
                  <Zap
                    size={30}
                    className="text-yellow-500"
                  />
                </div>
              </motion.div>

                <div>
                  <h3 className="font-bold text-xl group-hover:text-indigo-600 transition-colors">
                    Instant Processing
                  </h3>

                  <p className="text-slate-500 mt-2">
                    Fast recharges and bill payments.
                  </p>
                </div>

              </motion.div>

              <motion.div
              whileHover={{
                x: 8,
                scale: 1.02,
              }}
              transition={{
                duration: 0.3,
              }}
              className="flex gap-5 group cursor-pointer"
            >

                <motion.div
          animate={{
            y: [0, -5, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative"
        >
          <div className="absolute inset-0 bg-green-400 blur-2xl opacity-30 rounded-full" />

          <div className="relative w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">
            <Users
              size={30}
              className="text-green-600"
            />
          </div>
        </motion.div>

                <div>
                  <h3 className="font-bold text-xl group-hover:text-indigo-600 transition-colors">
                    Trusted Users
                  </h3>

                  <p className="text-slate-500 mt-2">
                    Growing community of satisfied customers.
                  </p>
                </div>
              </motion.div>

            </div>

          </div>

        </div>

      </section>

      {/* MISSION & VISION */}

      <section className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid md:grid-cols-2 gap-8">

         <motion.div
  whileHover={{
    y: -8,
    scale: 1.02,
  }}
  transition={{
    type: "spring",
    stiffness: 220,
    damping: 18,
  }}
  className="group bg-white rounded-[32px] p-10 shadow-sm hover:shadow-2xl border border-slate-100 hover:border-indigo-200 cursor-pointer"
>
  <motion.div
    whileHover={{
      scale: 1.1,
    }}
    transition={{
      duration: 0.25,
    }}
    className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center mb-6"
  >
    <Target
      size={34}
      className="text-indigo-600"
    />
  </motion.div>

  <h3 className="text-3xl font-bold group-hover:text-indigo-600 transition-colors duration-300">
    Our Mission
  </h3>

  <p className="mt-5 text-slate-600 leading-8">
    To provide secure, affordable, and accessible digital
    payment solutions that empower users and businesses
    across India.
  </p>
</motion.div>

     <motion.div
  whileHover={{
    y: -8,
    scale: 1.02,
  }}
  transition={{
    type: "spring",
    stiffness: 220,
    damping: 18,
  }}
  className="group bg-white rounded-[32px] p-10 shadow-sm hover:shadow-2xl border border-slate-100 hover:border-indigo-200 cursor-pointer"
>
  <motion.div
    whileHover={{
      scale: 1.1,
    }}
    transition={{
      duration: 0.25,
    }}
    className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center mb-6"
  >
    <Eye
      size={34}
      className="text-indigo-600"
    />
  </motion.div>

  <h3 className="text-3xl font-bold group-hover:text-indigo-600 transition-colors duration-300">
    Our Vision
  </h3>

  <p className="mt-5 text-slate-600 leading-8">
    To become one of India's most trusted digital payment
    ecosystems by delivering innovation, convenience,
    and reliability.
  </p>
</motion.div>

        </div>

      </section>

      {/* VALUES */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center">

          <h2 className="text-5xl font-bold">
            Our Core Values
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-14">



          <motion.div
            whileHover={{
              y: -12,
              scale: 1.03,
            }}
            transition={{
              type: "spring",
              stiffness: 250,
              damping: 18,
            }}
            className="group bg-white rounded-[32px] p-8 text-center shadow-sm border border-slate-100 hover:border-indigo-200 hover:shadow-2xl cursor-pointer overflow-hidden relative"
          >
            <motion.div
            whileHover={{ scale: 1.12 }}
            transition={{ duration: 0.25 }}
            className="mx-auto w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center"
          >
            <ShieldCheck
              size={34}
              className="text-indigo-600"
            />
          </motion.div>
            <h3 className="font-bold text-xl mt-5 group-hover:text-indigo-600 transition-colors">
              Security
            </h3>
          </motion.div>



          <motion.div
            whileHover={{
              y: -12,
              scale: 1.03,
            }}
            transition={{
              type: "spring",
              stiffness: 250,
              damping: 18,
            }}
            className="group bg-white rounded-[32px] p-8 text-center shadow-sm border border-slate-100 hover:border-indigo-200 hover:shadow-2xl cursor-pointer overflow-hidden relative"
          >
              <motion.div
              whileHover={{ scale: 1.12 }}
              transition={{ duration: 0.25 }}
              className="mx-auto w-16 h-16 rounded-2xl bg-pink-100 flex items-center justify-center"
            >
              <HeartHandshake
                size={34}
                className="text-pink-600"
              />
            </motion.div>
            <h3 className="font-bold text-xl mt-5 group-hover:text-pink-600 transition-colors">
                Trust
              </h3>
          </motion.div>



          <motion.div
              whileHover={{
                y: -12,
                scale: 1.03,
              }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 18,
              }}
              className="group bg-white rounded-[32px] p-8 text-center shadow-sm border border-slate-100 hover:border-indigo-200 hover:shadow-2xl cursor-pointer overflow-hidden relative"
            >
            <motion.div
              whileHover={{ scale: 1.12 }}
              transition={{ duration: 0.25 }}
              className="mx-auto w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center"
            >
              <Zap
                size={34}
                className="text-amber-500"
              />
            </motion.div>
            <h3 className="font-bold text-xl mt-5 group-hover:text-amber-500 transition-colors">
              Innovation
            </h3>
          </motion.div>

          

        </div>

      </section>


      {/* STATS */}

        <div className="text-center ">
          <p className="text-indigo-600 font-semibold uppercase tracking-[4px]">
            Statistics
          </p>

          <h2 className="text-4xl font-bold text-slate-900 mt-3">
            Our Impact in Numbers
          </h2>

          <p className="text-slate-500 mt-5 max-w-2xl mx-auto leading-7">
            Trusted by thousands of users with millions of successful
            transactions delivered securely every day.
          </p>
        </div>
      <section className="bg-white py-20">

        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-4 gap-8 text-center">

          

            <motion.div
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 18,
                }}
                className="group cursor-pointer"
              >
           <h3 className="text-5xl font-bold text-indigo-600">
  <Counter end={10} suffix="K+" />
</h3>
              <p className="mt-3 text-slate-500">
                Active Users
              </p>
            </motion.div>




             <motion.div
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 18,
                }}
                className="group cursor-pointer"
              >
             <h3 className="text-5xl font-bold text-indigo-600">
                <Counter end={1} suffix="M+" />
              </h3>
              <p className="mt-3 text-slate-500">
                Transactions
              </p>
            </motion.div>




            <motion.div
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 18,
                }}
                className="group cursor-pointer"
              >
              <h3 className="text-5xl font-bold text-indigo-600">
              <Counter end={99.9} suffix="%" />
            </h3>
              <p className="mt-3 text-slate-500">
                Success Rate
              </p>
            </motion.div>

            <motion.div
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 18,
              }}
              className="group cursor-pointer"
            >
             <h3 className="text-5xl font-bold text-indigo-600">
              <Counter end={24} suffix="/7" />
            </h3>
              <p className="mt-3 text-slate-500">
                Support
              </p>
            </motion.div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default AboutUs;