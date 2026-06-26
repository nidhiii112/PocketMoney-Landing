import { Star } from "lucide-react";

function Reviews() {
      
  const reviews = [
    {
      text: "PocketMoneySquare made paying utility bills effortless. Clean UI, instant confirmation.",
      name: "Priya Sharma",
      city: "Mumbai",
      initials: "PS",
      color: "bg-pink-100 text-pink-600",
    },
    {
      text: "Most reliable payment app I've used. Zero failed transactions in 8 months.",
      name: "Rahul Verma",
      city: "Delhi",
      initials: "RV",
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      text: "Cashback on recharges is a great bonus. Love the security features too.",
      name: "Anjali Patel",
      city: "Bangalore",
      initials: "AP",
      color: "bg-purple-100 text-purple-600",
    },
  ];

  const id = "review-section";
  return (
    <section className="bg-[#F5F7FF] py-8">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-20">

          <p className="uppercase tracking-[4px] font-bold text-purple-600">
            Reviews
          </p>

          <h2 className="mt-4 text-5xl font-bold text-slate-900">
            Loved by Users
          </h2>

        </div>

        {/* Review Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="
              bg-white
              rounded-[28px]
              p-8
              border
              border-slate-100

              shadow-[0_15px_40px_rgba(0,0,0,0.05)]

              hover:-translate-y-2
              hover:shadow-[0_30px_70px_rgba(0,0,0,0.12)]

              transition-all
              duration-300
              "
            >

              {/* Stars */}

              <div className="flex gap-1 mb-6">

                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    fill="#FBBF24"
                    stroke="#FBBF24"
                  />
                ))}

              </div>

              {/* Review Text */}

              <p className="text-slate-600 text-lg leading-8">
                "{review.text}"
              </p>

              {/* User */}

              <div className="flex items-center gap-4 mt-8">

                <div
                  className={`
                  w-12
                  h-12
                  rounded-full
                  flex
                  items-center
                  justify-center
                  font-bold
                  ${review.color}
                `}
                >
                  {review.initials}
                </div>

                <div>

                  <h4 className="font-bold text-slate-900 text-xl">
                    {review.name}
                  </h4>

                  <p className="text-slate-400">
                    {review.city}
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Reviews;