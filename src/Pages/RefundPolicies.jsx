function RefundPolicy() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold text-white">
            Refund Policy
          </h1>
          <p className="text-blue-100 mt-3">
            Last Updated: June 2026
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">

          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-800 mb-3">
              1. Introduction
            </h2>
            <p className="text-slate-600 leading-relaxed">
              At PocketMoney, we strive to provide reliable and seamless recharge,
              bill payment, and digital payment services. This Refund Policy
              outlines the conditions under which refunds may be processed for
              transactions made through our platform.
            </p>
          </section>

          {/* Successful Transactions */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-800 mb-3">
              2. Successful Transactions
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Once a recharge, bill payment, or other transaction has been
              successfully processed and confirmed by the service provider,
              the transaction is considered final and non-refundable.
            </p>
          </section>

          {/* Failed Transactions */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-800 mb-3">
              3. Failed Transactions
            </h2>
            <p className="text-slate-600 leading-relaxed">
              If a transaction fails but the payment amount is deducted from
              your account, the amount will be automatically refunded to the
              original payment source within 5–7 business days, depending on
              your bank or payment provider.
            </p>
          </section>

          {/* Duplicate Payments */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-800 mb-3">
              4. Duplicate Payments
            </h2>
            <p className="text-slate-600 leading-relaxed">
              In cases where a customer is charged multiple times for the same
              transaction due to a technical issue, PocketMoney will investigate
              the matter and process the eligible refund after verification.
            </p>
          </section>

          {/* Incorrect Information */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-800 mb-3">
              5. Incorrect Details Provided
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Refunds will not be issued for transactions completed using
              incorrect mobile numbers, account numbers, consumer IDs,
              operator selections, or any other incorrect information entered
              by the user.
            </p>
          </section>

          {/* Processing Time */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-800 mb-3">
              6. Refund Processing Time
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Approved refunds are generally processed within 5–7 business
              days. However, the actual credit time may vary depending on
              the payment gateway, banking institution, or service provider.
            </p>
          </section>

          {/* Cancellation */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-800 mb-3">
              7. Cancellation Policy
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Transactions initiated through PocketMoney cannot be cancelled once
              they have been submitted for processing. Users are advised to
              verify all transaction details before confirming payment.
            </p>
          </section>

          {/* Fraud */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-800 mb-3">
              8. Fraudulent Activities
            </h2>
            <p className="text-slate-600 leading-relaxed">
              PocketMoney reserves the right to deny refund requests if any
              fraudulent, abusive, suspicious, or unauthorized activity is
              detected during the investigation process.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-800 mb-3">
              9. Contact Us
            </h2>
            <p className="text-slate-600 leading-relaxed">
              If you have any questions regarding this Refund Policy or wish
              to report a failed transaction, please contact our support team.
            </p>

            <div className="mt-4 p-5 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-slate-700">
                <strong>Email:</strong> support@PocketMoney.com
              </p>
              <p className="text-slate-700">
                <strong>Phone:</strong> +91 XXXXX XXXXX
              </p>
              <p className="text-slate-700">
                <strong>Support Hours:</strong> Monday – Saturday,
                9:00 AM – 6:00 PM
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

export default RefundPolicy;