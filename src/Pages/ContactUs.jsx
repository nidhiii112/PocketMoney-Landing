import {
  Phone,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

function ContactUs() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* HERO SECTION */}
      <section
        className="
        bg-gradient-to-r
        from-blue-600
        via-indigo-600
        to-purple-600
        text-white
        py-24
        text-center
      "
      >
        <h1 className="text-4xl md:text-5xl font-bold">
          Contact Us
        </h1>

        <p className="mt-6 text-lg text-white/80">
          Home &gt; Contact Us
        </p>
      </section>

      {/* CONTACT CARDS */}
      <section className="max-w-5xl mx-auto px-4 -mt-16">

        <div className="grid md:grid-cols-3 gap-8">

          {/* Call Us */}
          <div
            className="
            bg-white
             rounded-[32px]
            p-10
            shadow-sm
            text-center
            hover:shadow-xl
            transition-all
            duration-300
          "
          >
            <div
              className="
              w-15 h-15
              mx-auto
              rounded-3xl
              bg-gradient-to-r
              from-blue-600
              to-purple-600
              flex
              items-center
              justify-center
            "
            >
              <Phone className="text-white" size={32} />
            </div>

            <h3 className="mt-6 text-2xl font-bold">
              Call Us Anytime
            </h3>

            <p className="mt-4 text-slate-600">
              +91 9711993306
            </p>

            <p className="text-slate-600">
              +91 9315969524
            </p>
          </div>

          {/* Email */}
          <div
            className="
            bg-white
            rounded-[32px]
            p-10
            shadow-sm
            text-center
            hover:shadow-xl
            transition-all
            duration-300
          "
          >
            <div
              className="
              w-15 h-15
              mx-auto
              rounded-3xl
              bg-gradient-to-r
              from-blue-600
              to-purple-600
              flex
              items-center
              justify-center
            "
            >
              <Mail className="text-white" size={32} />
            </div>

            <h3 className="mt-6 text-2xl font-bold">
              Email Us
            </h3>

            <p className="mt-4 text-slate-600">
              info@pocketmoneysquare.com
            </p>

            <p className="text-slate-600">
              help@pocketmoneysquare.com
            </p>
          </div>

          {/* Address */}
          <div
            className="
            bg-white
            rounded-[32px]
            p-10
            shadow-sm
            text-center
            hover:shadow-xl
            transition-all
            duration-300
          "
          >
            <div
              className="
              w-15 h-15
              mx-auto
              rounded-3xl
              bg-gradient-to-r
              from-blue-600
              to-purple-600
              flex
              items-center
              justify-center
            "
            >
              <MapPin className="text-white" size={32} />
            </div>

            <h3 className="mt-6 text-2xl font-bold">
              Office Address
            </h3>

            <p className="mt-4 text-slate-600">
              Omshrikanth Finance Pvt. Ltd. Plot No.- 571 KH No. 24/2 Basement,
                Kakrola Housing Complex- 110078
            </p>
              <br />
                   New Delhi, India
          </div>



        </div>

               {/* MAP SECTION */}
<div className="mt-14 flex justify-center">

  <div className="w-full max-w-5xl bg-white rounded-[32px] shadow-sm p-6">

    <h2 className="text-2xl font-bold text-center text-slate-800 mb-6">
      Find Our Office
    </h2>

    <div className="rounded-2xl overflow-hidden">
      <iframe
        title="Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.380713555544!2d77.02570367409366!3d28.
                  618349684727125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d054672405737%3A0xabd81b40f20a5
                  fe8!2sKakrola%20housing%20complex%2C%20Nishat%20Park%2C%20Sector%2015%20Dwarka%2C%20Dwarka%2C%20Delhi%2
                  C%20110078!5e0!3m2!1sen!2sin!4v1782290656977!5m2!1sen!2sin"
        className="w-full h-[400px] border-0"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>

  </div>

</div>

        {/* CONTACT FORM */}
        <div
          className="
          bg-white
          rounded-[40px]
          shadow-sm
          p-10
          mt-12
          mb-20
          max-w-5xl
          mx-auto
        "
        >

          <div className="text-center mb-10">

            <h2 className="text-4xl font-bold text-slate-800">
              Send Us A Message
            </h2>

            <p className="mt-3 text-slate-500">
              We'd love to hear from you.
            </p>

          </div>

          <form className="space-y-6">

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="block mb-2 font-medium">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="
                  w-full
                  border
                  border-slate-200
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  focus:border-indigo-500
                "
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Mobile Number
                </label>

                <input
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  className="
                  w-full
                  border
                  border-slate-200
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  focus:border-indigo-500
                "
                />
              </div>

            </div>

            <div>
              <label className="block mb-2 font-medium">
                Email Address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                className="
                w-full
                border
                border-slate-200
                rounded-2xl
                px-5
                py-4
                outline-none
                focus:border-indigo-500
              "
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Message
              </label>

              <textarea
                rows="6"
                placeholder="Write your message here..."
                className="
                w-full
                border
                border-slate-200
                rounded-2xl
                px-5
                py-4
                outline-none
                resize-none
                focus:border-indigo-500
              "
              />
            </div>

            <button
              type="submit"
              className="
              flex
              items-center
              justify-center
              gap-2
              w-full
              py-4
              rounded-2xl
              text-white
              font-semibold
              bg-gradient-to-r
              from-blue-600
              to-purple-600
              hover:scale-[1.02]
              transition
            "
            >
              <Send size={18} />
              Send Message
            </button>

          </form>

        </div>

      </section>

    </div>
  );
}

export default ContactUs;