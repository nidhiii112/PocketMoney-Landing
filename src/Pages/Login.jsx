import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, ShieldCheck } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/dashboard");
  };

  /* const navigate = useNavigate();

const [email, setEmail] = useState("");
const [password, setPassword] = useState(""); 

const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://localhost:5000/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    const data = await response.json();

    if (data.success) {

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      alert("Login Successful");

      navigate("/dashboard");

    } else {
      alert(data.message);
    }

  } catch (error) {
    console.log(error);
    alert("Server Error");
  }
};*/

  return (
    <div className="min-h-screen bg-slate-100 p-26 lg:p-10 flex items-center justify-center">

    <div  className="w-full max-w-25xl bg-white rounded-[32px] overflow-hidden shadow-2xl flex min-h-[125vh]">
  
      {/* Left Side */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-700 text-white p-12">

        <div className="absolute top-10 left-10">
          <div className="px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
            <span className="font-semibold text-lg">PocketMoney Square</span>
          </div>
        </div>

        <div className="flex flex-col justify-center max-w-lg">

          <div className="absolute top-25 right-5">
        <div className="px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
            ✅ Payment of ₹239 successful
        </div>
        </div>

          <h1 className="text-6xl font-bold leading-tight">
            Welcome
            <br />
            Back!
          </h1>

          <p className="mt-6 text-xl text-white/80">
            Login to manage your payments, recharges and wallet securely.
          </p>

          <div className="mt-12 space-y-5">

            <div className="flex items-center gap-3">
              <ShieldCheck />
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

        {/* Floating Card */}
        <div className="absolute bottom-28 right-12 bg-white/10 backdrop-blur-lg px-6 py-4 rounded-3xl border border-white/20">
          <p className="text-yellow-300 font-semibold">
            ₹500 Added To Wallet
          </p>
        </div>

      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center bg-white px-6">

        <div className="w-full max-w-md">

          <div className="flex justify-end gap-4 mb-12">
<Link
              to="/dashboard"
             className="px-6 py-2 font-medium text-gray-600">
              Login
            </Link>

            <Link
              to="/register"
              className="px-8 py-3 rounded-full bg-gradient-to-r
              from-blue-600 to-purple-600 text-white font-semibold"
            >
              Register
            </Link>

          </div>

          <h2 className="text-5xl font-bold text-slate-900">
            Login
          </h2>

          <p className="mt-3 text-gray-500">
            Welcome back! Please enter your details.
          </p>

          <form className="mt-10 space-y-6" onSubmit={handleSubmit}>

            <div>
              <label className="block text-sm font-semibold mb-2">
                EMAIL ADDRESS
              </label>

              <div className="flex items-center border rounded-xl px-4 py-4">
                <Mail size={18} className="text-gray-400" />
                <input
                  type="email"
                  placeholder="you@example.com"
                 // value={email}
                 // onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                PASSWORD
              </label>

              <div className="flex items-center border rounded-xl px-4 py-4">
                <Lock size={18} className="text-gray-400" />
                <input
                  type="password"
                  placeholder="Enter Password"
                  className="ml-3 w-full outline-none"
                 // value={password}
                 // onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-between text-sm">
              <label className="flex gap-2">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#" className="text-indigo-600">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl text-white font-semibold
              bg-gradient-to-r from-blue-600 to-purple-600
              hover:scale-[1.02] transition"
            >
              Login
            </button>

          </form>

          <p className="text-center mt-8 text-gray-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-indigo-600 font-semibold"
            >
              Register
            </Link>
          </p>

        </div>

      </div>
      </div>

    </div>
  );
}

export default Login;