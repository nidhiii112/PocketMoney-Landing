import {
  LayoutDashboard,
  Wallet,
  Smartphone,
  Receipt,
  History,
  User,
  Bell,
  Plus,
  Send,
  QrCode,
  ArrowDownCircle,
  Zap,
  Tv,
  Lightbulb,
  Car,
  Droplets,
  Flame,
  HandHeart,
  Building2,
  Landmark,
  Wifi,
} from "lucide-react";
import { useState } from "react";
import { ChevronDown, ChevronRight,} from "lucide-react";
// import { Navigate } from "react-router-dom";

function Dashboard() {
  const services = [
    { name: "Mobile Recharge", icon: Smartphone },
    { name: "DTH Recharge", icon: Tv },
    { name: "Electricity", icon: Lightbulb },
    { name: "FASTag", icon: Car },
    { name: "Insurance", icon: Receipt },
    { name: "Water Bill", icon: Droplets },
    { name: "Gas Bill", icon: Flame },
    { name: "Loan EMI", icon: Wallet },
    { name: "Donation", icon: HandHeart },
    { name: "Rental", icon: Building2 },
    { name: "BBPS", icon: Landmark },
    { name: "Broadband & Landline", icon: Wifi }
  ];

   const [reportsOpen, setReportsOpen] = useState(false);
   const [rechargeOpen, setRechargeOpen] = useState(false);
   const [billOpen, setBillOpen] = useState(false);
   const [verifyOpen, setVerifyOpen] = useState(false);
   const [paymentsOpen, setPaymentsOpen] = useState(false);

   /*const user = JSON.parse(
      localStorage.getItem("user")
    );

    if (!user) {
    return <Navigate to="/login" />;
    }
   */  
  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* SIDEBAR */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col">

        <div className="p-6 border-b">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            PocketMoney
          </h1>
        </div>

        <nav className="p-4 space-y-3">

          <SidebarItem icon={LayoutDashboard} text="Dashboard" active />


          {/* Reports Section */}

          <div>

          <button
            onClick={() => setReportsOpen(!reportsOpen)}
            className="w-full flex items-center justify-between px-4 py-4 rounded-2xl hover:bg-slate-100"
          >

            <div className="flex items-center gap-3">
              <Receipt size={20} />
              <span>Reports</span>
            </div>

            {reportsOpen ? (
              <ChevronDown size={18} />
            ) : (
              <ChevronRight size={18} />
            )}

          </button>

          {reportsOpen && (
            <div className="ml-8 mt-2 space-y-2">

              <div>

              <button
                onClick={() => setRechargeOpen(!rechargeOpen)}
                className="w-full flex items-center justify-between px-4 py-2 rounded-xl hover:bg-slate-100 text-slate-600"
              >
                <span>Recharges</span>

                {rechargeOpen ? (
                  <ChevronDown size={16} />
                ) : (
                  <ChevronRight size={16} />
                )}

              </button>

              {rechargeOpen && (
                <div className="ml-6 mt-2 space-y-2">

                  <button className="block w-full text-left px-4 py-2 rounded-lg hover:bg-slate-100 text-slate-500">
                    Mobile Recharge Reports
                  </button>

                  <button className="block w-full text-left px-4 py-2 rounded-lg hover:bg-slate-100 text-slate-500">
                    DTH Recharge Reports
                  </button>


                </div>
              )}

            </div>


      {/* Bill Payments Section */}
 <div>
        <button
          onClick={() => setBillOpen(!billOpen)}
          className="w-full flex items-center justify-between px-4 py-2 rounded-xl hover:bg-slate-100 text-slate-600"
        >
          <span>Bill Payments</span>

          {billOpen ? (
            <ChevronDown size={16} />
          ) : (
            <ChevronRight size={16} />
          )}
        </button>

        {billOpen && (
          <div className="ml-6 mt-2 space-y-2">

            <button className="block w-full text-left px-4 py-2 rounded-lg hover:bg-slate-100 text-slate-500">
              Electricity Bill Reports
            </button>

            <button className="block w-full text-left px-4 py-2 rounded-lg hover:bg-slate-100 text-slate-500">
              Water Bill Reports
            </button>

            <button className="block w-full text-left px-4 py-2 rounded-lg hover:bg-slate-100 text-slate-500">
             Gas Bill Reports
            </button>

            <button className="block w-full text-left px-4 py-2 rounded-lg hover:bg-slate-100 text-slate-500">
              Broadband Reports
            </button>

          </div>
        )}
      </div>


          {/* Verify Section */}

              <div>
        <button
          onClick={() => setVerifyOpen(!verifyOpen)}
          className="w-full flex items-center justify-between px-4 py-2 rounded-xl hover:bg-slate-100 text-slate-600"
        >
          <span>Verify</span>

          {verifyOpen ? (
            <ChevronDown size={16} />
          ) : (
            <ChevronRight size={16} />
          )}
        </button>

        {verifyOpen && (
          <div className="ml-6 mt-2 space-y-2">

            <button className="block w-full text-left px-4 py-2 rounded-lg hover:bg-slate-100 text-slate-500">
              Verify History
            </button>

          </div>
        )}
      </div>

       {/* Banking Section */}

              <button className="block w-full text-left px-4 py-2 rounded-xl hover:bg-slate-100 text-slate-600">
                Banking
              </button>

              {/* QR Collections Section */}

              <button className="block w-full text-left px-4 py-2 rounded-xl hover:bg-slate-100 text-slate-600">
                QR Collections
              </button>

            </div>
          )}

        </div>

          <SidebarItem icon={Receipt} text="CC Bill Payment Reports" />

          <SidebarItem icon={Wallet} text="Ledger Reports" />
          

          {/*Payment Section */}

          <SidebarItem icon={History} text="Payments" />

          <div>
            <button
              onClick={() => setPaymentsOpen(!paymentsOpen)}
              className="w-full flex items-center justify-between px-4 py-4 rounded-2xl hover:bg-slate-100"
            >
              <div className="flex items-center gap-3">
                <Receipt size={20} />
                <span>Payments</span>
              </div>

              {paymentsOpen ? (
                <ChevronDown size={18} />
              ) : (
                <ChevronRight size={18} />
              )}
            </button>

            {paymentsOpen && (
              <div className="ml-6 mt-2 space-y-2">

                <button className="block w-full text-left px-4 py-2 rounded-lg hover:bg-slate-100 text-slate-500">
                  Balance Return Requests
                </button>

                <button className="block w-full text-left px-4 py-2 rounded-lg hover:bg-slate-100 text-slate-500">
                  Payment Requests
                </button>
                </div>
                  )}
          </div>

          {/* Profile Section */}

          <SidebarItem icon={User} text="Profile" />

        </nav>

      </aside>

      {/* MAIN */}
      <main className="flex-1 p-8">

        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-8">

          <div>
            <h2 className="text-3xl font-bold text-slate-800">
             Welcome Back  👋

            </h2>

            <p className="text-slate-500">
              Manage your payments easily
            </p>
          </div>

          <div className="flex items-center gap-4">

            <button className="w-12 h-12 rounded-full bg-white shadow flex items-center justify-center">
              <Bell size={20} />
            </button>

            <img
              src="/src/assets/avatar.jpg.jpg"
              alt=""
              className="w-12 h-12 rounded-full"
            />

          </div> 
         
        </div>

        {/* WALLET CARD */}
        <div
          className="rounded-[32px] p-8 text-white
          bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"
        >
          <p className="opacity-80">
            Available Balance
          </p>

          <h1 className="text-5xl font-bold mt-2">
            ₹4,250.00
          </h1>

          <div className="flex gap-4 mt-8">

            <ActionButton icon={Plus} label="Add Money" />

            <ActionButton icon={Send} label="Send" />

            <ActionButton icon={QrCode} label="Scan QR" />

            <ActionButton
              icon={ArrowDownCircle}
              label="Withdraw"
            />

          </div>

        </div>

        {/* SERVICES */}
        <div className="mt-10">

          <div className="flex justify-between items-center mb-5">

            <h2 className="text-2xl font-bold text-slate-800">
              Services
            </h2>

          </div>

          <div className="grid grid-cols-3 md:grid-cols-4 gap-6">

            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={index}
                  className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
                >
                  <div
                    className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center"
                  >
                    <Icon
                      size={28}
                      className="text-indigo-600"
                    />
                  </div>

                  <h3 className="mt-5 font-semibold text-slate-800">
                    {service.name}
                  </h3>
                </div>
              );
            })}
          </div>

        </div>

        {/* RECENT TRANSACTIONS */}
        <div className="mt-10 bg-white rounded-3xl p-6">

          <h2 className="text-2xl font-bold mb-5">
            Recent Transactions
          </h2>

          <div className="space-y-4">

            <Transaction
              title="Jio Recharge"
              amount="-₹239"
              color="text-red-500"
            />

            <Transaction
              title="Money Received"
              amount="+₹500"
              color="text-green-500"
            />

            <Transaction
              title="Electricity Bill"
              amount="-₹850"
              color="text-red-500"
            />
            <Transaction
              title="Jio Recharge"
              amount="-₹239"
              color="text-red-500"
            />

            <Transaction
              title="Money Received"
              amount="+₹500"
              color="text-green-500"
            />

            <Transaction
              title="Electricity Bill"
              amount="-₹850"
              color="text-red-500"
            />
            <Transaction
              title="Jio Recharge"
              amount="-₹239"
              color="text-red-500"
            />

            <Transaction
              title="Money Received"
              amount="+₹500"
              color="text-green-500"
            />

            <Transaction
              title="Electricity Bill"
              amount="-₹850"
              color="text-red-500"
            />

          </div>

        </div>

      </main>
    </div>
  );
}

function SidebarItem({ icon: Icon, text, active }) {
  return (
    <button
      className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl
      ${
        active
          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
          : "hover:bg-slate-100"
      }`}
    >
      <Icon size={20} />
      {text}
    </button>
  );
}

function ActionButton({ icon: Icon, label }) {
  return (
    <button className="bg-white/20 backdrop-blur-md px-5 py-3 rounded-2xl flex items-center gap-2">
      <Icon size={18} />
      {label}
    </button>
  );
}
function Transaction({ title, amount, color }) {
  return (
    <div className="flex justify-between items-center bg-slate-50 rounded-2xl p-4">
      <span>{title}</span>
      <span className={`font-bold ${color}`}>
        {amount}
      </span>
    </div>
  );
}

export default Dashboard;