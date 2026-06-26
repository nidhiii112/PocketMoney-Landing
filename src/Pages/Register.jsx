import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, Phone, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";

function Register() {
  const [captcha, setCaptcha] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const generateCaptcha = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    let result = "";
    for (let i = 0; i < 5; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setCaptcha(result);
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (userCaptcha !== captcha) {
      alert("Invalid Captcha");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            full_name: fullName,
            email,
            mobile,
            password,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Registration Successful");
        navigate("/login");
      } else {
        alert("Registration Failed");
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-6 lg:p-10 flex items-center justify-center">

      <div className="w-full max-w-7xl bg-white rounded-[32px] overflow-hidden shadow-2xl flex min-h-[85vh]">

        {/* LEFT SIDE */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-700 text-white p-12">

          {/* Logo */}
          <div className="absolute top-10 left-5 z-20">
            <div className="px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
              <span className="font-bold text-lg">
                ⚡ PocketMoney Square
              </span>
            </div>
          </div>

          {/* Payment Success Card */}
          <div className="absolute top-30 right-10">
            <div className="px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
              ✅ Payment of ₹239 successful
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center max-w-lg">

            <h1 className="text-6xl font-bold leading-tight">
              Join PocketMoney Square
             
              Today!
            </h1>

            <p className="mt-6 text-xl text-white/80">
              Create your free account and start managing
              payments the smart way.
            </p>

            <div className="mt-12 space-y-5">

              <div className="flex items-center gap-3">
                🛡️
                <span>Bank-grade security & encryption</span>
              </div>

              <div className="flex items-center gap-3">
                ⚡
                <span>Instant transfers & bill payments</span>
              </div>

              <div className="flex items-center gap-3">
                🏦
                <span>BBPS certified payment platform</span>
              </div>

            </div>

          </div>

          {/* Wallet Card */}
          <div className="absolute bottom-20 right-12 bg-white/10 backdrop-blur-lg px-8 py-5 rounded-3xl border border-white/20">
            <p className="text-yellow-300 font-semibold text-lg">
              ₹500 Added To Wallet
            </p>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex-1 overflow-y-auto flex items-center justify-center px-8 py-12">

          <div className="w-full max-w-lg">

            {/* Top Buttons */}
            <div className="flex justify-end gap-4 mb-10">

              <Link
                to="/login"
                className="px-6 py-2 font-medium text-gray-600"
              >
                Login
              </Link>

              <button
                className="px-8 py-3 rounded-full bg-gradient-to-r
                from-blue-600 to-purple-600 text-white font-semibold"
              >
                Register
              </button>


            </div>

            {/* Heading */}
            <h2 className="text-5xl font-bold text-slate-900">
              Create Account
            </h2>

            <p className="mt-3 text-gray-500">
              Sign up for free and start paying smarter today.
            </p>

            {/* Form */}
            <form
              onSubmit={handleRegister}
              className="mt-10 space-y-5"
            >

              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  FULL NAME
                </label>

                <div className="flex items-center border rounded-xl px-4 py-4">
                  <User size={18} className="text-gray-400" />
                  <input
                  type="text"
                  placeholder="Your Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="ml-3 w-full outline-none"
                />
                </div>
              </div>

              {/* Mobile */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  MOBILE NUMBER
                </label>

                <div className="flex items-center border rounded-xl px-4 py-4">
                  <Phone size={18} className="text-gray-400" />
                  <input
                  type="tel"
                  placeholder="+91 9876543210"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="ml-3 w-full outline-none"
                />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  EMAIL ADDRESS
                </label>

                <div className="flex items-center border rounded-xl px-4 py-4">
                  <Mail size={18} className="text-gray-400" />
                 <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="ml-3 w-full outline-none"
                />
                </div>
              </div>

              {/* Password Row */}
              <div className="grid md:grid-cols-2 gap-4">

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    PASSWORD
                  </label>

                  <div className="flex items-center border rounded-xl px-4 py-4">
                    <Lock size={18} className="text-gray-400" />
                    <input
                      type="password"
                      placeholder="Min 8 chars"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="ml-3 w-full outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    CONFIRM PASSWORD
                  </label>

                  <div className="flex items-center border rounded-xl px-4 py-4">
                    <Lock size={18} className="text-gray-400" />
                    <input
                      type="password"
                      placeholder="Repeat Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="ml-3 w-full outline-none"
                    />
                  </div>
                </div>

              </div>

              {/* Terms */}
              <label className="flex items-start gap-3 text-sm text-gray-600">
                <input type="checkbox" className="mt-1" />
                <span>
                  I agree to PayEase's Terms of Service and Privacy Policy
                </span>
              </label>

              {/* Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-2xl text-white font-semibold
                bg-gradient-to-r from-blue-600 to-purple-600
                hover:scale-[1.02] transition"
              >
                Create Account →
              </button>

            </form>

            <div className="mt-6">

          <label className="block text-sm font-semibold mb-2">
            CAPTCHA
          </label>

          <div className="flex items-center gap-3">

              {/* Input Field */}
            <input
              type="text"
              placeholder="Enter captcha"
              value={userCaptcha}
              onChange={(e) => setUserCaptcha(e.target.value)}
              className="border rounded-xl px-4 py-3 outline-none"
            />


            {/* Refresh Button */}
            <button
              type="button"
              onClick={generateCaptcha}
              className="w-12 h-12 rounded-full border
              flex items-center justify-center
              hover:bg-slate-100 hover:rotate-180
              duration-500 transition"
            >
              <RefreshCw size={18} />
            </button>
            
            {/* Captcha Box */}
            <div
              className="px-5 py-3 rounded-xl text-white
              bg-blue-900/80 backdrop-blur-md border border-purple-400
              font-bold tracking-[0.3em]"
            >
              {captcha}
            </div>


          </div>

        </div>

            {/* Login Link */}
            <p className="text-center mt-6 text-gray-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-indigo-600 font-semibold"
              >
                Login
              </Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;