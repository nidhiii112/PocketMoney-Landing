import {
  Search,
  AlertCircle,
  MessageCircle,
  Lightbulb,
  RefreshCcw,
  Wallet,
  ShieldCheck,
  Phone,
  Mail,
  MessageSquare,
} from "lucide-react";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

function SupportCenter() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* HERO */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-15 text-center text-white">

        <h1 className="text-3xl md:text-4xl font-bold">
          Help & Support
        </h1>

        <p className="mt-4 text-white/80 text-lg">
          How can we help you today?
        </p>

       <div className="max-w-3xl mx-auto mt-10">

  <div
    className="
    relative
    bg-white/15
    backdrop-blur-xl
    border border-white/20
    rounded-3xl
    shadow-2xl
    overflow-hidden
  "
  >

    <Search
      size={24}
      className="
      absolute
      left-6
      top-1/2
      -translate-y-1/2
      text-white
    "
    />

    <input
      type="text"
      placeholder="Search complaints, refunds, transactions, FAQs..."
      className="
      w-full
      py-5
      pl-16
      pr-5
      bg-transparent
      text-white
      placeholder:text-white/70
      outline-none
      text-lg
    "
    />

  </div>

</div>

      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* QUICK SUPPORT */}

        <h2 className="text-3xl font-bold text-center mb-10">
          Quick Support
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <SupportCard
            icon={AlertCircle}
            title="Raise Complaint"
          />

          <SupportCard
            icon={MessageCircle}
            title="General Inquiry"
          />

          <SupportCard
            icon={Lightbulb}
            title="Feedback & Suggestion"
          />

          <SupportCard
            icon={RefreshCcw}
            title="Refund Request"
          />

          <SupportCard
            icon={Wallet}
            title="Failed Transaction"
          />

          <SupportCard
            icon={ShieldCheck}
            title="Verification Help"
          />

        </div>

        {/* FORM */}

        <div className="bg-white rounded-[40px] shadow-sm p-10 mt-16">

          <h2 className="text-3xl font-bold text-center mb-10">
            Submit a Support Ticket
          </h2>

          <form className="space-y-6">

            <div className="grid md:grid-cols-2 gap-6">

              <input
                type="text"
                placeholder="Full Name"
                className="border rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="text"
                placeholder="Mobile Number"
                className="border rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border rounded-2xl px-5 py-4 outline-none"
            />

            <select
              className="w-full border rounded-2xl px-5 py-4 outline-none"
            >
              <option>Select Issue Type</option>
              <option>General Inquiry</option>
              <option>Complaint</option>
              <option>Failed Recharge</option>
              <option>Failed Bill Payment</option>
              <option>Refund Request</option>
              <option>Wallet Issue</option>
              <option>Verification Help</option>
              <option>Other</option>
            </select>

            <input
              type="text"
              placeholder="Transaction ID (Optional)"
              className="w-full border rounded-2xl px-5 py-4 outline-none"
            />

            <textarea
              rows="5"
              placeholder="Describe your issue..."
              className="w-full border rounded-2xl px-5 py-4 outline-none resize-none"
            />

            <button
              type="submit"
              className="
              w-full
              py-4
              rounded-2xl
              text-white
              font-semibold
              bg-gradient-to-r
              from-blue-600
              to-purple-600
              hover:scale-[1.01]
              transition
            "
            >
              Submit Ticket
            </button>

          </form>

        </div>

        {/* FAQ */}

        <div className="mt-16">

          <h2 className="text-3xl font-bold text-center mb-10">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">

            <FaqItem
  question="My recharge failed but money was deducted?"
  answer="If your recharge fails but money is deducted, the amount is usually refunded automatically within 24–72 hours. If the refund is delayed, please raise a support ticket with your transaction ID."
/>

<FaqItem
  question="How long does a refund take?"
  answer="Refunds are generally processed within 24 to 72 hours depending on the payment provider and bank."
/>

<FaqItem
  question="How do I verify my account?"
  answer="Go to Profile → KYC Verification and upload your Aadhaar and PAN details. Verification is usually completed within a few hours."
/>

<FaqItem
  question="How can I add money to my wallet?"
  answer="Open Wallet → Add Money, enter the amount and complete the payment using UPI, Debit Card or Net Banking."
/>

<FaqItem
  question="How can I contact support?"
  answer="You can contact PocketMoney Square support via email, phone, WhatsApp, or by submitting a support ticket through this page."
/>
          </div>

        </div>

        {/* SUPPORT CHANNELS */}

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <ChannelCard
            icon={Phone}
            title="Call Support"
            value="+91 9711993306"
          />

          <ChannelCard
            icon={Mail}
            title="Email Support"
            value="info@pocketmoneysquare.com"
          />

          <ChannelCard
            icon={MessageSquare}
            title="WhatsApp Support"
            value="+91 9711993306"
          />

        </div>

      </div>

    </div>
  );
}

function SupportCard({ icon: Icon, title }) {
  return (
    <div
      className="
      bg-white
      rounded-3xl
      p-8
      shadow-sm
      hover:shadow-xl
      transition
      cursor-pointer
      text-center
    "
    >
      <Icon
        size={40}
        className="mx-auto text-indigo-600"
      />

      <h3 className="mt-4 font-semibold text-lg">
        {title}
      </h3>
    </div>
  );
}

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="
      bg-white
      rounded-3xl
      shadow-sm
      overflow-hidden
      transition-all
      duration-300
      "
    >
      <button
        onClick={() => setOpen(!open)}
        className="
        w-full
        flex
        justify-between
        items-center
        p-6
        text-left
        "
      >
        <span className="font-semibold text-lg">
          {question}
        </span>

        {open ? (
          <ChevronUp className="text-indigo-600" />
        ) : (
          <ChevronDown className="text-slate-500" />
        )}
      </button>

      {open && (
        <div className="px-6 pb-6 text-slate-600 leading-7">
          {answer}
        </div>
      )}
    </div>
  );
}

function ChannelCard({ icon: Icon, title, value }) {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm text-center">

      <Icon
        size={35}
        className="mx-auto text-indigo-600"
      />

      <h3 className="font-bold mt-4">
        {title}
      </h3>

      <p className="text-slate-500 mt-2">
        {value}
      </p>

    </div>
  );
}

export default SupportCenter;