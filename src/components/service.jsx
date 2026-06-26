import {
  Smartphone,
  Zap,
  Tv,
  Flame,
  Wifi,
  Car,
  CreditCard,
  Droplets,
  Building2,
  HandHeart,
  Wallet,
  Landmark,
} from "lucide-react";
import logo from "../assets/logo-new.png";

function Services() {
  const id = "services";
  const services = [
    {
      icon: Smartphone,
      title: "Prepaid & Postpaid Mobile",
    },
    {
      icon: Zap,
      title: "Electricity Bill",
    },
    {
      icon: Tv,
      title: "DTH",
    },
    {
      icon: Flame,
      title: "Gas Booking",
    },
    {
      icon: Wifi,
      title: "Broadband & Landline",
    },
    {
      icon: CreditCard,
      title: "Data Card",
    },
    {
      icon: Droplets,
      title: "Water Bill",
    },
    {
      icon: Building2,
      title: "BBPS",
    },
    {
      icon: Car,
      title: "E-Challan",
    },
    {
      icon: Landmark,
      title: "Rental",
    },
    {
      icon: HandHeart,
      title: "Donation",
    },
    {
      icon: Wallet,
      title: "Loans",
    },
  ];

  return (
    <section id={id} className="bg-[#F5F7FF] py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-slate-900">
            Utility Bill Payment and Recharge
          </h2>

          <p className="mt-6 text-xl text-slate-500 max-w-3xl mx-auto">
            Numerous utility services from your store and
            increases your daily income.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap- items-center">

          {/* Left Services */}

          <div className="flex justify-center lg:justify-start lg:translate-x-12">
          <div className="grid grid-cols-3 md:grid-cols-4 gap-y-14 gap-x-8 translate-x-8">

            {services.map((service, index) => {
              const Icon = service.icon;

              return (
              <div
                    key={index}
                    className="
                    flex
                    flex-col
                    items-center
                    cursor-pointer
                    transition-all
                    duration-300
                    ease-out
                    hover:-translate-y-3
                    "
                    >
                    <div
                    className="
                    w-20
                    h-20
                    rounded-full
                    bg-white
                    flex
                    items-center
                    justify-center
                    border-2
                    border-transparent
                    shadow-[0_8px_20px_rgba(0,0,0,0.08)]

                    hover:border-blue-500
                    hover:bg-[#F7F9FF]
                    hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)]

                    transition-all
                    duration-300
                    "
                  >
                    <Icon
                      size={34}
                      className="text-blue-600"
                    />
                  </div>

                  <p
                 className="
                 text-center
                 mt-4
                 text-sm
                 font-medium
                 text-slate-700
                "

                  >
                    {service.title}
                  </p>
                </div>
              );
            })}
          </div>
          </div>

          {/* Phone UI */}

          <div className="flex justify-center lg:justify-center lg:translate-x-12 mt-20 lg:mt-0">

            <div
              className="
              relative
              w-[360px]
              h-[700px]
              rounded-[55px]
              border-[10px]
              border-slate-800
              bg-white
              overflow-hidden
              shadow-[0_40px_100px_rgba(0,0,0,0.15)]
            "
            >

              {/* Notch */}

              <div
                className="
                absolute
                top-0
                left-1/2
                -translate-x-1/2
                w-32
                h-8
                bg-slate-800
                rounded-b-3xl
              "
              />

              {/* Screen */}

              <div className="pt-20 px-6">

                <div className="flex justify-center">
                  <img
                    src={logo}
                    alt="Logo"
                    className="h-8 object-contain"
                  />
                </div>

                <h3 className="text-center mt-8 text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  PocketMoney Square
                </h3>

                {/* App Grid */}

                <div className="grid grid-cols-4 gap-4 mt-12">

                  {services.map((service, index) => {
                    const Icon = service.icon;

                    return (
                      <div
                        key={index}
                        className="flex flex-col items-center"
                      >
                        <div
                          className="
                          w-16
                          h-16
                          rounded-2xl
                          bg-[#F8FAFF]
                          flex
                          items-center
                          justify-center
                          shadow-md
                        "
                        >
                          <Icon
                            size={26}
                            className="text-blue-600"
                          />
                        </div>

                        <p className="text-[11px] text-center mt-2 text-slate-600">
                          {service.title.split(" ")[0]}
                        </p>
                      </div>
                    );
                  })}

                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Services;