import React from "react";

function TermsConditions() {

  const sections = [
  {
    title: "1. Introduction",
    content:
      "Welcome to PocketMoney Square. By accessing or using our website, mobile application, and services, you agree to be bound by these Terms & Conditions. These terms govern your use of recharge services, bill payments, wallet services, and other financial features offered through PocketMoney.",
  },

  {
    title: "2. Eligibility",
    content:
      "You must be at least 18 years of age and legally capable of entering into binding agreements under applicable laws. By using PocketMoney, you represent and warrant that all information provided by you is accurate and complete.",
  },

  {
    title: "3. User Account",
    content:
      "Users may be required to register an account to access certain services. You are solely responsible for maintaining the confidentiality of your account credentials and for all activities performed through your account.",
  },

  {
    title: "4. Services Offered",
    content:
      "PocketMoney Square provides services including but not limited to mobile recharge, DTH recharge, electricity bill payment, water bill payment, gas bill payment, FASTag recharge, subscription payments, wallet services, and other financial utility services.",
  },

  {
    title: "5. Transaction Authorization",
    content:
      "By initiating a transaction through PocketMoney Square, you authorize us and our service partners to process the transaction on your behalf. Users must verify all details before confirming any payment.",
  },

  {
    title: "6. Pricing & Charges",
    content:
      "Certain services may attract convenience fees, processing charges, taxes, or service fees. Applicable charges will be displayed before completion of the transaction.",
  },

  {
    title: "7. Failed Transactions",
    content:
      "In the event of a failed transaction where payment has been deducted, refunds are generally processed automatically within 3 to 7 business days depending upon banks, payment gateways, and service providers.",
  },

  {
    title: "8. Refund Policy",
    content:
      "Refunds are subject to verification of transaction status. Successful recharges, bill payments, and completed transactions may not be eligible for refunds except where required by applicable law or service provider policy.",
  },

  {
    title: "9. Wallet Usage",
    content:
      "Wallet services, if provided, must only be used for lawful transactions. PocketMoney reserves the right to suspend wallet functionality in cases of suspicious activity, fraud detection, or regulatory requirements.",
  },

  {
    title: "10. User Responsibilities",
    content:
      "Users are responsible for providing accurate customer details, account numbers, mobile numbers, biller information, and payment information. PocketMoney shall not be responsible for losses arising from incorrect information entered by the user.",
  },

  {
    title: "11. Prohibited Activities",
    content:
      "Users shall not engage in fraudulent transactions, money laundering, unauthorized access attempts, misuse of promotional offers, hacking, reverse engineering, or any unlawful activity while using PocketMoney services.",
  },

  {
    title: "12. KYC & Verification",
    content:
      "PocketMoney Square may request identity verification, KYC documents, or additional information as required by law, regulators, banking partners, or payment service providers.",
  },

  {
    title: "13. Service Availability",
    content:
      "Although we strive to provide uninterrupted services, PocketMoney Square does not guarantee continuous availability. Services may be temporarily unavailable due to maintenance, technical failures, network issues, or third-party outages.",
  },

  {
    title: "14. Third-Party Services",
    content:
      "Certain services available through PocketMoney Square may be provided by third-party partners, payment gateways, banks, and utility providers. PocketMoney shall not be liable for delays, interruptions, or failures caused by such third parties.",
  },

  {
    title: "15. Intellectual Property",
    content:
      "All trademarks, logos, branding elements, software, graphics, designs, content, and materials available on PocketMoney are protected by applicable intellectual property laws and remain the exclusive property of PocketMoney.",
  },

  {
    title: "16. Privacy & Data Protection",
    content:
      "Your use of PocketMoney Square is subject to our Privacy Policy. We collect, process, and protect user information in accordance with applicable privacy laws and industry standards.",
  },

  {
    title: "17. Limitation of Liability",
    content:
      "PocketMoney Square shall not be liable for indirect, incidental, consequential, punitive, or special damages arising from the use or inability to use our services, including transaction failures, service interruptions, or third-party issues.",
  },

  {
    title: "18. Suspension & Termination",
    content:
      "PocketMoney Square reserves the right to suspend, restrict, or terminate access to any user account without prior notice if fraudulent activity, misuse, legal violations, or security concerns are detected.",
  },

  {
    title: "19. Modifications to Terms",
    content:
      "PocketMoney Square may update these Terms & Conditions from time to time. Updated versions will be published on the website and continued use of the platform constitutes acceptance of such modifications.",
  },

  {
    title: "20. Governing Law",
    content:
      "These Terms & Conditions shall be governed by and interpreted in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of competent courts.",
  },

  {
    title: "21. Contact Information",
    content:
      "For questions regarding these Terms & Conditions, users may contact us through the Contact Us page, email support@pocketmoneysquare.com, or our official support channels.",
  },
];

  return (
    <div className="min-h-screen bg-slate-50">

      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-24 text-center text-white">

        <h1 className="text-5xl md:text-7xl font-bold">
          Terms & Conditions
        </h1>

        <p className="mt-6 text-lg text-white/80">
          Please read these Terms & Conditions carefully before using PocketMoney services.
        </p>

        <div className="mt-6 inline-flex px-5 py-2 rounded-full bg-white/20 backdrop-blur-md">
          Effective Date: June 2026
        </div>

      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">

        <div className="space-y-6">

          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-white rounded-[32px] p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold">
                {section.title}
              </h2>

              <p className="mt-4 text-slate-600 leading-8">
                {section.content}
              </p>
            </div>
          ))}

        </div>

      </section>

    </div>
  );
}

export default TermsConditions;