"use client";

import Image from "next/image"
import Link from "next/link"
import { Menu, X, Phone, MessageCircle, ArrowRight, Home, Calendar } from 'lucide-react';
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 text-black backdrop-blur-md shadow-xl border-b border-amber-100/50"
          : "bg-gradient-to-br from-amber-700 via-orange-800 to-red-900 text-white"
      }`}
    >
      <div className="container mx-auto h-20 flex justify-between items-center px-5 relative">
        {/* Logo */}
        <Link href="/" className="group">
          <Image
            src="/assets/Logo/logoNav.png"
            alt="Logo"
            width={50}
            height={50}
            className="cursor-pointer drop-shadow-lg group-hover:drop-shadow-xl size-20"
            priority
          />
        </Link>

        {/* Hamburger Button */}
        <button
          className="md:hidden p-2 rounded-xl hover:bg-yellow-50/50 transition-all duration-300 group relative overflow-hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="relative z-10">
            {isOpen ? (
              <X
                size={28}
                className="text-yellow-700 group-hover:text-yellow-900"
              />
            ) : (
              <Menu
                size={28}
                className="text-yellow-700 group-hover:text-yellow-900"
              />
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-10 items-center">
          {[
            { href: "/", label: "หน้าแรก", icon: Home },
            { href: "/programs", label: "โปรแกรมทัวร์", icon: Calendar },
            { href: "/about", label: "เกี่ยวกับเรา & ติดต่อเรา", icon: MessageCircle }
          ].map((item, idx) => (
            <li key={idx} className="relative group">
              <Link
                href={item.href}
                className="text-lg font-medium text-white hover:text-yellow-300 transition-all duration-300 flex items-center gap-1 px-2 py-1 rounded-lg"
              >
                {item.label}
              </Link>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-red-500 transition-all duration-300 group-hover:w-full"></div>
            </li>
          ))}
          <li className="hidden lg:block ml-4">
            <a
              href="tel:0944249595"
              className="bg-[#DAA520] text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-[#B8860B] transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <Phone className="w-4 h-4" />
              สอบถาม
            </a>
          </li>
        </ul>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden fixed top-20 left-0 w-full h-[calc(100vh-5rem)] bg-white/95 backdrop-blur-md border-b shadow-2xl z-40 overflow-y-auto">
            <ul className="flex flex-col p-6 space-y-1">
              {[
                { href: "/", label: "หน้าแรก" },
                { href: "/programs", label: "โปรแกรมทัวร์" },
                { href: "/about", label: "เกี่ยวกับเรา & ติดต่อเรา" },
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg py-4 px-6 border-b border-gray-100 hover:bg-yellow-50 transition-all duration-300 flex items-center justify-between group"
                  >
                    <span className="font-medium text-gray-700 group-hover:text-yellow-600">
                      {item.label}
                    </span>
                    <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-300 ml-4" />
                  </Link>
                </li>
              ))}
              <li className="pt-4 mt-4 border-t border-gray-100">
                <a
                  href="tel:0944249595"
                  className="bg-[#DAA520] text-white px-6 py-3 rounded-full text-base font-semibold flex items-center justify-center gap-2 mx-6 hover:bg-[#B8860B] transition-all duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  <Phone className="w-5 h-5" />
                  โทรสอบถาม
                </a>
              </li>
            </ul>
          </div>
        )}

        {/* Mobile Overlay */}
        {isOpen && (
          <div
            className="md:hidden fixed inset-0 bg-black/20 z-30"
            onClick={() => setIsOpen(false)}
          />
        )}
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </nav>
  );
}
