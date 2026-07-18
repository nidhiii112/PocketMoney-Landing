import {
  ExternalLink,
  Globe2,
  Users,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { Link } from "react-router-dom";
import logo from "../assets/logo-new.png";
import googlePlay from "../assets/google-play.png";

function Footer() {
    const id = "footer-section";
  return (
    <footer id={id} className="bg-[#07132E] text-white py-20 scroll-mt-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-4 gap-14">

          {/* Logo + About */}
 
          <div>

            <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center">
              <img
                src={logo}
                alt="Pocketmoney Logo"
                className="w-14 object-contain"
              />
            </div>

            <p className="mt-8 text-slate-300 leading-8 text-lg">
              Simplifying digital payments for everyone.
              Secure, fast, and always available.
            </p>


            {/* Social Media */}

            <div className="mt-8">

              <h4 className="text-sm font-semibold text-slate-300 mb-4">
                Follow Us
              </h4>

              <div className="flex gap-3">

                <a
                  href="https://www.facebook.com/share/17AqbP4K4i/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-blue-600 transition-all duration-300
                  flex items-center justify-center
                  "
                >
                  <FaFacebookF size={18} />
                </a>

                <a
                  href="https://www.instagram.com/pocketmoneysquare?utm_source=qr&igsh=NGNobmVydWtvMXNl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-pink-900 transition-all duration-300 flex items-center justify-center"
                >
                  <FaInstagram size={18} />
                </a>

                <a
                  href="https://x.com/pocketmoneysq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-sky-500 transition-all duration-300 flex items-center justify-center
                  "
                >
                  <FaXTwitter size={18} />
                </a>

                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-green-600 transition-all duration-300 flex items-center justify-center"
                >
                  <FaWhatsapp size={18} />
                </a>

              </div>

            </div>


            {/* Download App */}
            <div className="mt-8">
              <h4 className="text-lg font-semibold mb-4">
                Download App
              </h4>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block transition-transform duration-300 hover:scale-105"
              >
                <img
                  src="/src/assets/google-play.png"
                  alt="Get it on Google Play"
                  className="h-14 w-auto"
                />
              </a>
            </div>



          </div>

          {/* Product */}

          <div>

            <h3 className="font-bold text-xl mb-8">
              PRODUCT
            </h3>

            <ul className="space-y-5 text-slate-300">

          <li>
            <a
              href="#services"
              className="hover:text-white transition"
            >
              Services
            </a>
          </li>

          <li>
            <a
              href="#how-it-works"
              className="hover:text-white transition"
            >
              How It Works
            </a>
          </li>

          <li>
            <Link
              to="/features"
              className="hover:text-white transition"
            >
              Features
            </Link>
          </li>

        </ul>

          </div>

          {/* Company */}

          <div>

            <h3 className="font-bold text-xl mb-8">
              COMPANY
            </h3>

            <ul className="space-y-5 text-slate-300">

              <li>
                <Link
                  to="/about"
                  className="hover:text-white cursor-pointer transition"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/refund-policy"
                  className="hover:text-white cursor-pointer transition"
                >
                  Refund Policy
                </Link>
              </li>

            <li>              
            <Link
              to="/support"
              className="hover:text-white cursor-pointer transition"
            >
              FAQs
            </Link>
            </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="font-bold text-xl mb-8">
              CONTACT
            </h3>

            <div className="space-y-5 text-slate-300">

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>info@pocketmoneysquare.com</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+91 9711993306</span>
              </div>

               


              {/* Written Address */}
              <div className="flex gap-3 items-start">
                <MapPin size={32} className="mt-" />
                <p className="text-sm leading-relaxed">
                  Omshrikanth Finance Pvt. Ltd.
                  <br />
                  Plot No.- 571 KH No. 24/2 Basement,
                
                   Kakrola Housing Complex- 110078
                  <br />
                   New Delhi, India
                </p>
              </div>

          {/* MAP */}
              <div className="mt-5 w-full max-w-[250px] rounded-xl overflow-hidden">
                <iframe
                  title="Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.380713555544!2d77.02570367409366!3d28.618349684727125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d054672405737%3A0xabd81b40f20a5fe8!2sKakrola%20housing%20complex%2C%20Nishat%20Park%2C%20Sector%2015%20Dwarka%2C%20Dwarka%2C%20Delhi%2C%20110078!5e0!3m2!1sen!2sin!4v1782290656977!5m2!1sen!2sin"
                  width="100%"
                  height="150"
                  style={{ border: 0 }}
                  loading="lazy"
                />
              </div>

            </div>

           

          </div>

        </div>


        {/* Bottom Footer */}

        <div
          className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4"
        >

          <p className="text-slate-400">
            © 2026 OMSHRIKANTH FINANCE PRIVATE LIMITED. All rights reserved.
          </p>

          <div className="flex gap-6 text-slate-400">

            <Link
              to="/privacy-policy"
              className="hover:text-white transition"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms-conditions"
              className="hover:text-white transition"
            >
              Terms & Conditions
            </Link>

            <Link
              to="/support"
              className="hover:text-white transition"
            >
              Support
            </Link>

            <Link
              to="/contact"
              className="hover:text-white transition"
            >
              Contact Us
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;