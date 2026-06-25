import { ShieldCheck, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Hero() {
  return (
<div 
id="hero"
className="bg-[#F5F7FF] pt-30 pb-20 flex items-start scroll-mt-20 "> 
         <div className="max-w-7xl mx-auto px-6 w-full">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <div>

            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border
             border-indigo-200 bg-white text-indigo-600 font-medium shadow-sm">
              <ShieldCheck size={18} />
              Trusted by 10,000+ Users
            </div>

            <h1 className="mt-4 text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-slate-900">    
                Pay Smarter.
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Live Better.
              </span>
            </h1>

            <p className="mt-8 text-xl text-slate-500 leading-relaxed max-w-xl">
              Recharge, pay bills, send money — all in one beautifully
              simple platform. Fast, secure, and always available.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <Link to="/contact">
              <button className="flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-semibold bg-gradient-to-r 
              from-blue-600 to-purple-600 shadow-lg hover:scale-105 transition">
                Start Free
                <ArrowRight size={18} />
              </button>
              </Link>

               <a 
               href="#services">
              <button className="px-8 py-4 rounded-2xl bg-white border border-indigo-200 text-indigo-600 
              font-semibold hover:bg-indigo-50 transition">
                Explore Services
              </button>
              </a>

            </div>

            <div className="flex flex-wrap gap-8 mt-10 text-slate-500 font-medium">

              <div>✓ Instant Transfers</div>

              <div>✓ Bank-Grade Security</div>

              <div>✓ 24/7 Support</div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="relative flex justify-center lg:justify-end pr-20 overflow-visible">

            {/* Wallet Card */}
              <motion.div
          
              animate={{
                y: [0, -20, 0],
                rotate: [0, 0.5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
                className="w-[380px] h-[550px] ml-auto bg-gradient-to-br from-blue-600 via-indigo-600 
                to-purple-600 rounded-[45px] p-4 text-white shadow-[-28px_12px_25px_rgba(0,0,0,0.15)] relative animate -bounce"
              >
              <p className="text-l opacity-90 mt-3">
                PocketMoney Wallet
              </p>
              <div className="h-5"></div>
              <h2 className="text-4xl lg:text-5xl font-bold mt-2 leading-none">
                ₹4,250.00
              </h2>

              <div className="grid grid-cols-3 gap-6 mt-16 place-items-center">
                <div className="flex flex-col items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/20 mx-auto flex items-center justify-center text-2xl">
                    +
                  </div>
                  <p className="mt-3">Add</p>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/20 mx-auto flex items-center justify-center text-xl">
                    ↗
                  </div>
                  <p className="mt-3">Send</p>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/20 mx-auto flex items-center justify-center text-xl">
                    ⚡
                  </div>
                  <p className="mt-3">Pay</p>
                </div>

              </div>

              <div className="absolute top-[55%] left-0 right-0 bg-white text-slate-800 rounded-[35px] p-6 h-[260px]">
                <p className="text-xs font-bold tracking-widest text-slate-400">
                  RECENT
                </p>

                <div className="mt-4 space-y-4">

                  <div className="bg-slate-50 rounded-2xl p-3 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold">
                        Money Received
                      </h4>
                      <p className="text-slate-400">
                        From Rahul
                      </p>
                    </div>

                    <span className="text-purple-600 font-bold">
                      +₹500
                    </span>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold">
                        Jio Recharge
                      </h4>
                      <p className="text-slate-400">
                        Mobile • ₹239
                      </p>
                    </div>

                    <span className="text-red-500 font-bold">
                      -₹239
                    </span>
                  </div>

                </div>

              </div>

            </motion.div>

            {/* Floating Card Top */}
            <motion.div
              animate={{
                y: [0, -18, 0],
                rotate: [0, 0.5, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
              className="absolute top-10 right-4 bg-white rounded-3xl p-5
                shadow-[-20px_10px_35px_rgba(255,255,255,0.6)] z-[30]"
            >
              <h4 className="font-bold text-slate-800 size-l">
                Payment Successful
              </h4>

              <p className="text-slate-400">
                ₹239 — Jio Prepaid
              </p>

            </motion.div>

            {/* Floating Card Bottom */}
                      <motion.div
              animate={{
                y: [0, -18, 0],
                rotate: [0, 0.5, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
              className="absolute top-[75%] -left-1 bg-white/95 backdrop-blur-xl rounded-3xl p-4
                shadow-[-28px_12px_25px_rgba(0,0,0,0.15)] z-30"
            >
              <h4 className="font-bold size-l">+₹500 Received</h4>
              <p className="text-purple-600">From Rahul</p>
            </motion.div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Hero;