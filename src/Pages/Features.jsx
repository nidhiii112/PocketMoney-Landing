import {
  Smartphone,
  Wallet,
  ShieldCheck,
  Zap,
  CreditCard,
  Receipt,
  Clock,
  Lock,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";



const benefits = [
  {
    icon: <Zap size={24} />,
    title: "Instant Payments",
    desc: "Transactions in seconds",
  },
  {
    icon: <Lock size={24} />,
    title: "Secure",
    desc: "Bank-level protection",
  },
  {
    icon: <Clock size={24} />,
    title: "24/7 Access",
    desc: "Pay anytime",
  },
  {
    icon: <Receipt size={24} />,
    title: "Tracking",
    desc: "Complete history",
  },
];

const featureSections = [
  {
    title: "Recharge & Bill Payments",
    icon: <Smartphone size={36} />,
    features: [
      "Mobile Recharge",
      "DTH Recharge",
      "Electricity Bills",
      "Water Bills",
      "Gas Bills",
      "FASTag Recharge",
    ],
  },
  {
    title: "AEPS",
    icon: <Wallet size={36} />,
    features: [
      "Balance Inquiry",
      "Send Money",
      "Cash withdrawl",
      "24x7 AEPS Service",
      "Mini Statement",
      "Failed Transaction Resolution",
    ],
  },
  {
    title: "Financial Services",
    icon: <CreditCard size={36} />,
    features: [
      "Loan Repayment",
      "Subscription Payments",
      "Credit Card Bills",
      "Insurance Payments",
      "Utility Services",
    ],
  },
  {
    title: "Advanced Security",
    icon: <ShieldCheck size={36} />,
    features: [
      "OTP Verification",
      "Encrypted Transactions",
      "Secure Login",
      "Fraud Protection",
      "Privacy Protection",
    ],
  },
];

export default function Features() {
  return (
    <div className="bg-white text-gray-900">

      {/* Hero */}
      <section className="py-16 bg-gradient-to-r from-violet-600 to-indigo-600 text-white">
  <div className="max-w-6xl mx-auto px-6 text-center">
    <h1 className="text-3xl md:text-4xl font-bold mb-4">
      Everything You Need For Digital Payments
    </h1>

    <p className="max-w-2xl mx-auto text-base text-violet-100">
      Recharge, pay bills, manage your wallet and enjoy secure transactions
      from a single platform.
    </p>
  </div>
</section>


<div className="flex justify-center py-12">
  <div className="relative group">

    {/* Glow */}
    <div className="absolute inset-0 bg-violet-500 blur-3xl opacity-20 group-hover:opacity-40 transition duration-500" />

    {/* Wallet Card */}
    <div className="relative bg-white rounded-2xl p-5 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 w-[320px]">

      <div className="flex justify-between items-center mb-6">
        <h3 className="font-semibold text-lg">
          PocketMoney Square Wallet
        </h3>

        <Wallet className="text-violet-600" />
      </div>

      <p className="text-gray-500 text-sm">
        Available Balance
      </p>

      <h2 className="text-3xl font-bold mt-1">
        ₹12,540
      </h2>

      <div className="mt-6 flex justify-between">
        <div>
          <p className="text-xs text-gray-400">
            Last Recharge
          </p>
          <p className="font-medium">
            ₹499
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-400">
            Cashback
          </p>
          <p className="font-medium text-green-600">
            ₹250
          </p>
        </div>
      </div>

    </div>
  </div>
</div>

      {/* Main Features */}
      <section className="py-4">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-8">

            {featureSections.map((section, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl border p-8 shadow-sm hover:shadow-xl transition duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-violet-100 flex items-center justify-center text-violet-600 mb-6">
                  {section.icon}
                </div>

                <h3 className="text-base font-semibold mb-6">
                  {section.title}
                </h3>

                <div className="space-y-4">
                  {section.features.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle
                        size={28}
                        className="text-green-500"
                      />

                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Benefits */}
     <section className="py-16 bg-gray-50">
  <div className="max-w-6xl mx-auto px-6">

    <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
      Why Choose PocketMoney?
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

      {benefits.map((item, index) => (
       <motion.div
  key={index}
  whileHover={{
    y: -6,
    scale: 1.03,
  }}
  transition={{
    type: "spring",
    stiffness: 300,
    damping: 15,
  }}
  className="
  group
  bg-white
  rounded-xl
  border border-gray-100
  p-4
  shadow-sm
  hover:shadow-lg
  hover:shadow-violet-100
  cursor-pointer
  overflow-hidden
  "

        >
         <div className="
w-10
h-10
rounded-lg
bg-violet-100
flex
items-center
justify-center
text-violet-600
mb-3
group-hover:bg-violet-600
group-hover:text-white
transition-all
duration-300
">
            {item.icon}
          </div>

          <h3 className="font-semibold text-sm md:text-base">
            {item.title}
          </h3>

          <p className="text-sm text-gray-500">
            {item.desc}
          </p>

          {/* Animated line */}
          <div className="mt-4 h-1 w-0 bg-violet-600 rounded-full group-hover:w-full transition-all duration-500" />
          <div
  className="
  absolute
  inset-0
  -translate-x-full
  group-hover:translate-x-full
  transition-transform
  duration-1000
  bg-gradient-to-r
  from-transparent
  via-white/40
  to-transparent
  skew-x-12
  pointer-events-none
  "
/>
        </motion.div>
      ))}

    </div>

  </div>
</section>

      <div className="relative  flex items-center justify-center my-16">

  <div className="absolute rotate-[-12deg] animate-pulse bg-gradient-to-r from-violet-600 to-indigo-600 text-white p-5 rounded-2xl w-64 shadow-xl">
    <p className="text-sm opacity-80">
      Virtual Card
    </p>

    <h3 className="text-lg font-semibold mt-3">
      **** **** **** 4598
    </h3>
  </div>

  <div className="absolute rotate-[10deg] translate-x-12 translate-y-6 bg-white p-5 rounded-2xl w-64 shadow-xl border">
    <p className="text-sm text-gray-500">
      Rewards Card
    </p>

    <h3 className="text-lg font-semibold mt-3">
      ₹1,250 Cashback
    </h3>
  </div>

</div>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">

          <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-3xl p-12 text-center text-white">

            <h2 className="text-4xl font-bold mb-4">
              Start Managing Payments Smarter
            </h2>

            <p className="text-violet-100 mb-8">
              Join thousands of users who trust PocketMoney for fast,
              secure, and convenient digital payments.
            </p>


           
              <Link to="/register">
            <button className="bg-white text-violet-700 px-8 py-4 rounded-xl font-semibold flex items-center gap-2 mx-auto">
          Get Started
          <ArrowRight size={18} />
        </button>
      </Link>

          </div>

        </div>
      </section>

    </div>
  );
}