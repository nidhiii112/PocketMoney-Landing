function Stats() {
  const id = "stats-section";
  const stats = [
    {
      value: "10K+",
      label: "Active Users",
      color: "text-blue-600",
    },
    {
      value: "50+",
      label: "Services",
      color: "text-purple-600",
    },
    {
      value: "99.9%",
      label: "Success Rate",
      color: "text-green-600",
    },
    {
      value: "24/7",
      label: "Support",
      color: "text-orange-500",
    },
  ];

  return (
    <section id={id} className="bg-white py-25 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

          {stats.map((item, index) => (
            <div
              key={index}
                        className="
            bg-[#F8FAFF]
            rounded-[24px]
            p-6
            text-center
            border
            border-slate-100
            shadow-[-8px_12px_25px_rgba(0,0,0,0.15)]
            hover:bg-[#ECEFF4]
            hover:shadow-[-12px_18px_35px_rgba(0,0,0,0.25)]
            transition-all
            duration-500
            "
            >
              <h2
                className={`text-3xl font-bold ${item.color}`}
              >
                {item.value}
              </h2>

              <p className="mt-2 text-slate-500 text-sm font-medium">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;