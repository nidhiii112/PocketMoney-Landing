import {
  ShieldCheck,
  Lock,
  Database,
  CreditCard,
  FileText,
  Cookie,
  UserCheck,
  Globe,
  Clock3,
  Mail,
} from "lucide-react";

import { motion } from "framer-motion";

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* HERO */}

      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-24 text-white">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
          >

            <div className="inline-block px-5 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-sm mb-6">
              Last Updated : June 2026
            </div>

            <h1 className="text-4xl md:text-6xl font-bold">
              Privacy Policy
            </h1>

            <p className="max-w-3xl mx-auto mt-6 text-lg text-white/80 leading-8">
              Your privacy matters to us. This page explains how
              Pocket Money Square collects, uses, stores and protects your
              information while using our services.
            </p>

          </motion.div>

        </div>

      </section>

      {/* CONTENT */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-4 gap-10">

          {/* SIDEBAR */}

          <div className="lg:col-span-1">

            <div className="sticky top-24 bg-white rounded-3xl shadow-lg p-6">

              <h3 className="text-xl font-bold mb-5">
                Contents
              </h3>

              <ul className="space-y-4 text-slate-600">

                <li>
                  <a href="#intro" className="hover:text-indigo-600 transition">
                    Introduction
                  </a>
                </li>

                <li>
                  <a href="#collect" className="hover:text-indigo-600 transition">
                    Information We Collect
                  </a>
                </li>

                <li>
                  <a href="#personal" className="hover:text-indigo-600 transition">
                    Personal Information
                  </a>
                </li>

                <li>
                  <a href="#payment" className="hover:text-indigo-600 transition">
                    Payment Information
                  </a>
                </li>

                <li>
                  <a href="#device" className="hover:text-indigo-600 transition">
                    Device Information
                  </a>
                </li>

                <li>
                  <a href="#usage" className="hover:text-indigo-600 transition">
                    How We Use Data
                  </a>
                </li>

                <li>
                  <a href="#security" className="hover:text-indigo-600 transition">
                    Security
                  </a>
                </li>

                <li>
                  <a href="#cookies" className="hover:text-indigo-600 transition">
                    Cookies
                  </a>
                </li>

                <li>
                  <a href="#rights" className="hover:text-indigo-600 transition">
                    Your Rights
                  </a>
                </li>

                <li>
                  <a href="#contact" className="hover:text-indigo-600 transition">
                    Contact
                  </a>
                </li>

              </ul>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="lg:col-span-3 space-y-8">

            {/* INTRO */}

            <motion.div
              id="intro"
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl shadow-md p-8 border border-slate-100"
            >

              <div className="flex items-center gap-4 mb-5">

                <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center">
                  <ShieldCheck className="text-indigo-600" />
                </div>

                <h2 className="text-3xl font-bold">
                  Introduction
                </h2>

              </div>

              <p className="text-slate-600 leading-8">

                Thank you for showing interest in Pocket Money Square . We value the trust you place in us. We are committed to protecting your privacy. This Privacy Policy explains how we collect, use and share your personal information. This Privacy Notice applies to your use of our website, and/or Services, and covers information collected in connection with your access to and use of our website and/or Services. Please read this Privacy Notice carefully. By continuing to interact with us, you are consenting to the practices described in this Privacy Policy. If you do not agree to the terms of this Privacy Policy, please do not use or access our Website and/ or Services.
<br/>
                Our Privacy Policy is subject to change from time to time without notice and it is strongly recommended that you periodically review our Privacy Policy as available on the Application/Website.

              </p>

            </motion.div>

            {/* INFORMATION WE COLLECT */}

            <motion.div
              id="collect"
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl shadow-md p-8 border border-slate-100"
            >

              <div className="flex items-center gap-4 mb-5">

                <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <Database className="text-blue-600" />
                </div>

                <h2 className="text-3xl font-bold">
                  Information We Collect
                </h2>

              </div>

         <p className="text-slate-600 leading-8">
  We collect or receive information you provide when you apply, use or sign up for/on a 
  PocketMoney Square AEPS Acquiring or other Services, go through our identity or account verification process,
   authenticate into your account, communicate with us, answer our surveys, upload content, or otherwise use 
   the Services.
</p>

<h3 className="text-xl font-semibold mt-6">
  We collect or receive information about you when you use our AEPS Acquiring and/or Services, including:
</h3>

<ul className="list-disc list-outside ml-8 mt-4 space-y-4 text-slate-600 leading-8">
  <li>
    <strong>Identification Information:</strong> Your name; email address; mailing address; mobile/phone 
    number; passport, driving license, PAN, or other government-issued identification;
     or other historical, contact, and demographic 
    information when you apply, use or sign up for a Pocket Money Square AEPS Acquiring and/or other Services,
     signature, and authentication credentials (for example, information you use to login to your account),
      including IP address.
  </li>

  <li>
    <strong>Background Information:</strong> To the extent permitted by applicable laws, we may obtain 
    background check reports from public records of criminal convictions and arrest records. We may use 
    your information, including your full name, government-issued
     identification number, and date of birth, to obtain such reports.
  </li>

  <li>
    <strong>Financial Information:</strong> Information such as bank account, payment card numbers, 
    credit reports, and other publicly available information.
  </li>

  <li>
    <strong>Credit, Compliance and Fraud:</strong> Information about you from third parties in connection
     with any credit investigation, credit eligibility, identity or account verification process, fraud 
     detection process, or collection procedure, or as may otherwise be required by applicable law. This
      includes, without limitation, the receipt and exchange of account or credit-related information with 
      any credit reporting agency or credit bureau, where lawful, and any person or corporation with whom
       you have had, currently have,
     or may have a financial relationship, including without limitation past, present, and 
     future places of employment, financial institutions, and personal reporting agencies.
  </li>

  <li>
    <strong>Transaction Information:</strong> When you use our AEPS Acquiring and/or other Services to make,
     accept, request, or record payments, we receive information about when and where the transactions occur,
      the names of the transacting parties, a description of the transactions, the payment or transfer amounts,
       billing and shipping information, and the devices and payment methods used to complete the transactions.
  </li>

  <li>
    <strong>Other Information You Provide:</strong> Information that you voluntarily provide to us, including
     any survey responses; participation in contests, promotions, or other prospective seller marketing forms
    or devices; suggestions for improvements; referrals; or any other actions performed on the Services.
  </li>
</ul>

            </motion.div>

            {/* PERSONAL */}

            <motion.div
              id="personal"
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl shadow-md p-8 border border-slate-100"
            >

              <div className="flex items-center gap-4 mb-5">

                <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center">
                  <UserCheck className="text-purple-600" />
                </div>

                <h2 className="text-3xl font-bold">
                  Personal Information
                </h2>

              </div>

              <p className="text-slate-600 leading-8">

                  We collect personal information that you voluntarily provide when you create an account, 
                  access our services, complete verification procedures, or communicate with us. This 
                  information enables us to verify your identity, provide secure payment services, comply 
                  with legal obligations, and enhance your overall experience with PocketMoney.


              </p>

              <ul className="list-disc ml-8 mt-5 space-y-2 text-slate-600">

                <li>Full name, date of birth, and gender.</li>

                <li>Email address, mobile number, and residential address.</li>

                <li>Government-issued identification details (such as Aadhaar, PAN, Passport, or Driving License) for identity verification.</li>

                <li>Account login credentials, including username and encrypted password.</li>

                <li>Profile information, profile photo, and account preferences.</li>

                <li>Communication details submitted through customer support, feedback forms, or contact requests.</li>

              </ul>
            </motion.div>

            {/* PAYMENT */}

            <motion.div
              id="payment"
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl shadow-md p-8 border border-slate-100"
            >

              <div className="flex items-center gap-4 mb-5">

                <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">
                  <CreditCard className="text-green-600" />
                </div>

                <h2 className="text-3xl font-bold">
                  Payment Information
                </h2>

              </div>

              <p className="text-slate-600 leading-8">

                  To process payments and provide our financial services, PocketMoney may collect certain payment and transaction-related
                   information. This information is used solely for processing transactions, verifying payments, preventing fraudulent 
                   activities, complying with legal obligations, and ensuring the security of our platform.


              </p>

              <ul className="list-disc ml-8 mt-5 space-y-2 text-slate-600">

                 <li>Bank account details required for payment processing and settlements.</li>

                  <li>Debit card, credit card, or UPI payment information submitted during transactions.</li>

                  <li>Transaction history, including payment amount, date, time, and transaction status.</li>

                  <li>Billing details, payment preferences, and selected payment methods.</li>

                  <li>Wallet balance, recharge records, and payment confirmations.</li>

                  <li>Information received from payment gateways and banking partners to complete and secure transactions.</li>

              </ul>

            </motion.div>

                        {/* DEVICE INFORMATION */}

            <motion.div
              id="device"
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl shadow-md p-8 border border-slate-100"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-cyan-100 flex items-center justify-center">
                  <Globe className="text-cyan-600" />
                </div>

                <h2 className="text-3xl font-bold">
                  Device & Technical Information
                </h2>
              </div>

              <p className="text-slate-600 leading-8">
                 Information about your device, including your hardware model, operating system and version, device name, 
                 unique device identifier, mobile network information, and information about the device's interaction with our Services.
              </p>

              <ul className="list-disc ml-8 mt-5 space-y-2 text-slate-600">
                <li>Device model and hardware specifications.</li>

              <li>Operating system name and version.</li>

              <li>Device name and unique device identifiers.</li>

              <li>Mobile network and internet connection details.</li>

              <li>IP address, browser type, and device settings.</li>

              <li>Information about how your device interacts with our services.</li>
              </ul>

            </motion.div>

            {/* HOW WE USE DATA */}

            <motion.div
              id="usage"
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl shadow-md p-8 border border-slate-100"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center">
                  <FileText className="text-indigo-600" />
                </div>

                <h2 className="text-3xl font-bold">
                  How We Use Your Information
                </h2>
              </div>

              <p className="text-slate-600 leading-8">
                  PocketMoney Square uses the information we collect to deliver, maintain, and improve our digital payment services.
                   Your information helps us verify your identity, process transactions securely, provide customer support, 
                   comply with legal requirements, and enhance the overall user experience while protecting our platform from 
                   unauthorized access and fraudulent activities.

              </p>

              <ul className="list-disc ml-8 mt-5 space-y-2 text-slate-600">
                <li>To create, manage, and maintain your PocketMoney account.</li>

              <li>To process payments, recharges, bill payments, and other financial transactions securely.</li>

              <li>To verify your identity and complete KYC or account authentication procedures.</li>

              <li>To detect, prevent, and investigate fraud, unauthorized activities, and security threats.</li>

              <li>To communicate important updates, transaction notifications, service announcements, and customer support responses.</li>

              <li>To comply with applicable laws, regulatory requirements, and legal obligations.</li>

              <li>To improve our website, mobile application, products, and overall user experience.</li>

              <li>To analyze usage trends and enhance the performance, reliability, and security of our services.</li>
              </ul>

            </motion.div>

            {/* DATA SHARING */}

            <motion.div
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl shadow-md p-8 border border-slate-100"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-violet-100 flex items-center justify-center">
                  <Database className="text-violet-600" />
                </div>

                <h2 className="text-3xl font-bold">
                  Sharing of Information
                </h2>
              </div>

              <p className="text-slate-600 leading-8">
                  PocketMoney Square respects your privacy and does not sell or rent your personal information to third parties. However, 
                  we may share your information with trusted partners, service providers, financial institutions, or regulatory 
                  authorities when necessary to provide our services, comply with legal obligations, enhance security, or protect the 
                  rights and interests of our users and the platform.

              </p>

              <ul className="list-disc ml-8 mt-5 space-y-2 text-slate-600">
                <li>With payment gateways, banks, and financial institutions to process transactions securely.</li>

              <li>With trusted third-party service providers who assist in operating, maintaining, and improving our services.</li>

              <li>With government authorities, regulators, or law enforcement agencies when required by applicable laws or legal processes.</li>

              <li>To prevent, detect, investigate, and respond to fraud, security incidents, or unauthorized activities.</li>

              <li>During business transfers such as mergers, acquisitions, restructuring, or sale of assets, where permitted by law.</li>

              <li>With your consent or at your direction for specific services or integrations requested by you.</li>
              </ul>

            </motion.div>

            {/* SECURITY */}

            <motion.div
              id="security"
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl shadow-md p-8 border border-slate-100"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">
                  <Lock className="text-green-600" />
                </div>

                <h2 className="text-3xl font-bold">
                  Data Security
                </h2>
              </div>

              <p className="text-slate-600 leading-8">
                  PocketMoney Square is committed to protecting your personal and financial information through industry-standard security
                   measures. We implement appropriate technical, administrative, and organizational safeguards to prevent unauthorized
                    access, disclosure, alteration, or destruction of your data while ensuring the confidentiality and integrity of our 
                    services.
  <br/>
  We use secure communication protocols, encrypted data transmission, access control mechanisms, and continuous system monitoring 
  to help ensure that your information remains protected throughout its lifecycle. Access to sensitive information is strictly limited 
  to authorized personnel who require such access to perform their responsibilities and are bound by confidentiality obligations.
<br/>
  In addition, we regularly review and update our security measures to address evolving cybersecurity threats and maintain 
  compliance with applicable industry standards. Our systems are monitored for suspicious activities, and appropriate actions are 
  taken to detect, investigate, and prevent unauthorized or fraudulent access to our platform.

<br/>
  While PocketMoney takes every reasonable precaution to safeguard your information, no method of electronic transmission or storage 
  can be guaranteed to be completely secure. We encourage users to protect their account credentials, use strong passwords, avoid sharing 
  login information, and notify us immediately if they suspect any unauthorized access to their account.

<br/>
              </p>

            </motion.div>

            {/* COOKIES */}

            <motion.div
              id="cookies"
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl shadow-md p-8 border border-slate-100"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center">
                  <Cookie className="text-orange-600" />
                </div>

                <h2 className="text-3xl font-bold">
                  Cookies & Tracking Technologies
                </h2>
              </div>

              <p className="text-slate-600 leading-8">
                  PocketMoney Square uses cookies and similar tracking technologies to enhance your browsing experience, improve the
                   functionality of our website and services, and better understand how users interact with our platform. These
                    technologies help us remember your preferences, maintain secure sessions, analyze website performance, and deliver
                     a more personalized experience.

              </p>

              <ul className="list-disc ml-8 mt-5 space-y-2 text-slate-600">
                 <li>To remember your login session and account preferences for a seamless user experience.</li>

                <li>To analyze website traffic, user behavior, and platform performance through analytics tools.</li>

                <li>To improve website functionality, loading speed, and overall service quality.</li>

                <li>To maintain the security of your account and detect suspicious or unauthorized activities.</li>

                <li>To personalize content, features, and recommendations based on your preferences.</li>

                <li>To measure the effectiveness of marketing campaigns and improve customer engagement.</li>
              </ul>

            </motion.div>

            {/* THIRD PARTY SERVICES */}

            <motion.div
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl shadow-md p-8 border border-slate-100"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-pink-100 flex items-center justify-center">
                  <Globe className="text-pink-600" />
                </div>

                <h2 className="text-3xl font-bold">
                  Third-Party Services
                </h2>
              </div>

              <p className="text-slate-600 leading-8">
                  PocketMoney Square may engage trusted third-party service providers to support the operation, maintenance, and enhancement
                   of our platform. These third parties assist us in delivering secure payment services, identity verification, analytics,
                    customer support, and other essential business functions. We ensure that such providers access your information only
                     to the extent necessary to perform their services and are obligated to protect your data in accordance with
                      applicable privacy and security standards.

              </p>

              <ul className="list-disc ml-8 mt-5 space-y-2 text-slate-600">
                <li>Payment gateways and banking partners for processing secure financial transactions.</li>

              <li>Identity verification and KYC service providers to comply with regulatory requirements.</li>

              <li>Cloud hosting and infrastructure providers for secure data storage and platform availability.</li>

              <li>Analytics and performance monitoring services to improve the functionality and user experience of PayEase.</li>

              <li>Customer support and communication platforms for handling user inquiries and service notifications.</li>

              <li>Government authorities or regulatory bodies when disclosure is required by applicable laws or legal obligations.</li>
              </ul>

            </motion.div>


                        {/* YOUR RIGHTS */}

            <motion.div
              id="rights"
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl shadow-md p-8 border border-slate-100"
            >
              <div className="flex items-center gap-4 mb-5">

                <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <UserCheck className="text-blue-600" />
                </div>

                <h2 className="text-3xl font-bold">
                  Your Rights
                </h2>

              </div>

           

              <ul className="list-disc ml-8 mt-5 space-y-2 text-slate-600">
                <li>You have the right to access the personal information we hold about you.</li>

              <li>You may request the correction or updating of any inaccurate or incomplete personal information.</li>

              <li>You can request the deletion of your personal information, subject to applicable legal and regulatory requirements.</li>

              <li>You have the right to withdraw your consent for certain data processing activities where consent is the legal basis.</li>

              <li>You may opt out of receiving promotional emails, notifications, or marketing communications from Pocket Money at any time.</li>

              <li>You have the right to request a copy of your personal information in accordance with applicable data protection laws.</li>

              <li>You may contact our support team if you have any concerns regarding the collection, use, or security of your personal information.</li>
                  </ul>

            </motion.div>


        

            {/* CONTACT */}

            <motion.div
              id="contact"
              whileHover={{
                y: -8,
                scale: 1.01,
              }}
              transition={{
                duration: .3,
              }}
              className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-10 text-white mt-10"
            >

              <div className="flex items-center gap-4 mb-6">

                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">

                  <Mail size={30} />

                </div>

                <div>

                  <h2 className="text-3xl font-bold">
                    Contact Us
                  </h2>

                  <p className="text-white/80">
                    Have questions regarding this Privacy Policy?
                  </p>

                </div>

              </div>

              <div className="space-y-4 text-white/90">

                <p>

                  <strong>Email : info@pocketmoneysquare.com</strong>
                  <br />
                  {/* support@PocketMoney.com */}

                </p>

                <p>

                  <strong>Phone : 9711993306</strong>
                  <br />
                  {/* +91-XXXXXXXXXX */}

                </p>

                <p>

                  <strong>Address : Omshrikanth Finance Pvt. Ltd.
                
                   Kakrola Housing Complex- 110078,  New Delhi, India </strong>
                  <br />
                  {/* Company Address */}

                </p>

              </div>

            </motion.div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default PrivacyPolicy;
