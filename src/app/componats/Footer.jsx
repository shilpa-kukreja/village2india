"use client";
import axios from 'axios';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { FiChevronDown, FiChevronUp, FiMail, FiPhone, FiMapPin, FiDownload, FiSmartphone } from 'react-icons/fi';
import { FaGooglePlay, FaApple, FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [activeSection, setActiveSection] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setMsg("Please enter a valid email address");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/subscriber/subscriber", { email });
      setMsg(res.data.message);
      setEmail("");
      
      // Clear success message after 5 seconds
      setTimeout(() => setMsg(""), 5000);
    } catch (error) {
      if (error.response) {
        setMsg(error.response.data.message);
      } else {
        setMsg("Something went wrong. Please try again.");
      }
      
      // Clear error message after 5 seconds
      setTimeout(() => setMsg(""), 5000);
    }
  };

  const toggleSection = (section) => {
    if (activeSection === section) {
      setActiveSection(null);
    } else {
      setActiveSection(section);
    }
  };
return (
  <footer className="bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white">
    
    {/* Main Footer */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Column 1 */}
        <div className="space-y-6">
          
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#a0603f] to-[#a85931] rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">VI</span>
            </div>
            <h1 className="text-2xl font-bold tracking-wide">Village2India</h1>
          </div>

          <p className="text-gray-400 text-sm leading-relaxed">
            Your trusted source for premium organic products. We deliver health and wellness right to your doorstep.
          </p>

          {/* Contact */}
          <div className="space-y-3 text-sm">
            <div className="flex items-start space-x-3 hover:text-[#a0603f] transition">
              <FiMapPin className="text-[#a0603f] mt-1" />
              <span className="text-gray-400">23/A Village Road, Green City</span>
            </div>
            <div className="flex items-center space-x-3 hover:text-[#a0603f] transition">
              <FiPhone className="text-[#a0603f]" />
              <span className="text-gray-400">+91 8888-256-868</span>
            </div>
            <div className="flex items-center space-x-3 hover:text-[#a0603f] transition">
              <FiMail className="text-[#a0603f]" />
              <span className="text-gray-400">support@village2india.com</span>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold mb-3 text-gray-300">Follow Us</h4>
            <div className="flex space-x-3">
              {[FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaLinkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-[#a0603f] hover:scale-110 transition-all duration-300 shadow-md"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2 */}
        <div className="space-y-6">
          <div
            className="flex justify-between items-center cursor-pointer md:cursor-default"
            onClick={() => isMobile && toggleSection("quickLinks")}
          >
            <h3 className="text-lg font-semibold">Quick Links</h3>
            {isMobile && (activeSection === "quickLinks" ? <FiChevronUp /> : <FiChevronDown />)}
          </div>

          {(activeSection === "quickLinks" || !isMobile) && (
            <ul className="space-y-3 animate-fadeIn">
              {[
                { href: "/", label: "Home" },
                { href: "/all-products", label: "Shop" },
                { href: "/about-us", label: "About Us" },
                { href: "/contact", label: "Contact" },
                { href: "/blogs", label: "Blog" },
                { href: "/track-order", label: "Track Order" },
                { href: "/testimonials", label: "Testimonials" }
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#a0603f] transition-all duration-200 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-gray-600 rounded-full mr-3 group-hover:bg-[#a0603f]"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Column 3 */}
        <div className="space-y-6">
          <div
            className="flex justify-between items-center cursor-pointer md:cursor-default"
            onClick={() => isMobile && toggleSection("support")}
          >
            <h3 className="text-lg font-semibold">Support</h3>
            {isMobile && (activeSection === "support" ? <FiChevronUp /> : <FiChevronDown />)}
          </div>

          {(activeSection === "support" || !isMobile) && (
            <ul className="space-y-3 animate-fadeIn">
              {[
                { href: "/login", label: "Login / Register" },
                { href: "/privacy-policy", label: "Privacy Policy" },
                { href: "/terms-refund-policy", label: "Terms & Conditions" },
                { href: "/return-refund-policy", label: "Refund Policy" },
                { href: "/shipping-policy", label: "Shipping Policy" },
                { href: "/cancellation-policy", label: "Cancellation Policy" },
                { href: "/contact", label: "Contact Support" },
                // { href: "/wholesale", label: "Wholesale Inquiry" }
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#a0603f] transition-all duration-200 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-gray-600 rounded-full mr-3 group-hover:bg-[#a0603f]"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Column 4 */}
        <div className="space-y-6">

          {/* Newsletter */}
          <div className="bg-gray-900/60 backdrop-blur-lg border border-gray-800 rounded-xl p-5 shadow-lg">
            <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">
              Get offers & updates directly in your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#a0603f]"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#a0603f] hover:bg-[#a34b1f] px-4 rounded-r-lg text-sm font-medium transition"
                >
                  Join
                </button>
              </div>

              {msg && (
                <div className="text-xs text-[#a0603f]">{msg}</div>
              )}
            </form>
          </div>

          {/* App */}
          <div className="space-y-3">
            <h4 className="font-semibold">Get App</h4>
            <div className="flex flex-col gap-3">
              {[{ icon: FaGooglePlay, name: "Google Play" }, { icon: FaApple, name: "App Store" }].map((app, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex items-center justify-between bg-gray-800 px-4 py-3 rounded-lg hover:bg-gray-700 transition hover:scale-[1.02]"
                >
                  <div className="flex items-center space-x-3">
                    <app.icon className="text-[#a0603f]" />
                    <span className="text-sm">{app.name}</span>
                  </div>
                  <FiDownload className="text-gray-500" />
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>

    {/* Bottom */}
    <div className="border-t border-gray-800 py-5 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} Village2India — Made with ❤️
    </div>
  </footer>
);
};

// Add CSS for fade animation
const styles = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .animate-fadeIn {
    animation: fadeIn 0.3s ease-out;
  }
`;

// Add styles to head
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}

export default Footer;