function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Create Account",
      description:
        "Sign up with your mobile number in under 30 seconds.",
    },
    {
      number: "02",
      title: "Select Service",
      description:
        "Pick any recharge, bill, or payment from 50+ options.",
    },
    {
      number: "03",
      title: "Make Payment",
      description:
        "Pay securely via UPI, card, or your PocketMoney Square wallet.",
    },
    {
      number: "04",
      title: "Get Confirmation",
      description:
        "Instant digital receipt delivered to your phone.",
    },
  ];

  return (
    
    <section 
    id="how-it-works"
    className="bg-white py-28">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center">
          <p className="text-purple-600 font-bold tracking-[3px] uppercase">
            Simple Process
          </p>

          <h2 className="mt-4 text-5xl font-bold text-slate-900">
            How It Works
          </h2>

          <p className="mt-5 text-xl text-slate-500">
            Four steps to complete any payment.
          </p>
        </div>

        {/* Timeline */}

        <div className="relative mt-24">

          {/* Line */}

          <div
            className="
            hidden lg:block
            absolute
            top-9
            left-[12%]
            right-[12%]
            h-[3px]
            bg-gradient-to-r
            from-blue-200
            via-purple-300
            to-blue-200
            "
          />

          {/* Steps */}

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">

            {steps.map((step, index) => (
              <div
                key={index}
                className="
                text-center
                group
                cursor-pointer
                transition-all
                duration-300
                hover:-translate-y-3
                "
              >

                {/* Number Box */}

                <div
                  className="
                  w-20
                  h-20
                  mx-auto
                  rounded-[24px]
                  bg-gradient-to-br
                  from-blue-600
                  to-purple-600
                  flex
                  items-center
                  justify-center
                  text-white
                  text-3xl
                  font-bold
                  shadow-[0_15px_35px_rgba(99,102,241,0.35)]
                  group-hover:scale-105
                  group-hover:shadow-[0_25px_50px_rgba(99,102,241,0.45)]

                  transition-all
                  duration-300
                  "
                >
                  {step.number}
                </div>

                {/* Title */}

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {step.title}
                </h3>

                {/* Description */}

                <p className="mt-4 text-slate-500 leading-8 text-lg">
                  {step.description}
                </p>
      
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;