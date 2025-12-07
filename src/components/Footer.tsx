"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  Facebook,
  Instagram,
  MessageCircle,
  Globe,
  ArrowUp,
  Heart,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#8B1538] via-[#A52A2A] to-[#6E0F10] text-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-40 h-40 bg-yellow-200/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-56 h-56 bg-red-200/20 rounded-full blur-3xl animate-float delay-500"></div>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="group">
            <div className="mb-4 animate-fade-in">
              <Image
                src="/assets/Logo/logoNav.png"
                alt="Bodhivana Journey"
                width={80}
                height={80}
                className="mb-4 drop-shadow-2xl cursor-pointer"
              />
            </div>
            <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent">
              Bodhivana Journey
            </h3>
            <p className="text-yellow-100 text-sm leading-loose group-hover:text-white transition-colors duration-300">
              เส้นทางแห่งศรัทธา สู่ดินแดนพุทธภูมิ
              <br />
              <br />
              ทัวร์แสวงบุญอินเดีย จัดเองดูแลเอง ไม่ส่งต่อ
            </p>
            <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
              <Heart className="w-4 h-4 text-red-400 fill-current animate-pulse" />
              <span className="text-xs text-yellow-200">ด้วยใจเพื่อศรัทธา</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              เมนูหลัก
              <ArrowUp className="w-4 h-4 rotate-180" />
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "หน้าแรก" },
                { href: "/programs", label: "โปรแกรมทัวร์" },
                { href: "/about", label: "เกี่ยวกับเรา" },
                { href: "/contact", label: "ติดต่อเรา" },
              ].map((item, idx) => (
                <li key={idx} className="group">
                  <Link
                    href={item.href}
                    className="text-yellow-100 hover:text-white transition-all duration-300 flex items-center gap-2 group-hover:translate-x-2"
                  >
                    {item.label}
                    <ArrowUp className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              ติดต่อเรา
              <Phone className="w-5 h-5" />
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 p-2 rounded-lg hover:bg-white/10 transition-all duration-300 group">
                <Phone className="w-5 h-5 flex-shrink-0 mt-1 text-red-300 group-hover:text-white" />
                <div>
                  <a
                    href="tel:0944249595"
                    className="text-yellow-100 hover:text-white transition-colors duration-200 block"
                  >
                    094-424-9595
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 p-2 rounded-lg hover:bg-white/10 transition-all duration-300 group">
                <Mail className="w-5 h-5 flex-shrink-0 mt-1 text-red-300 group-hover:text-white" />
                <div>
                  <a
                    href="mailto:bodhivanajourney@gmail.com"
                    className="text-amber-100 hover:text-white transition-colors duration-200 block"
                  >
                    bodhivanajourney@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 p-2 rounded-lg hover:bg-white/10 transition-all duration-300 group">
                <Globe className="w-5 h-5 flex-shrink-0 mt-1 text-red-300 group-hover:text-white" />
                <div>
                  <a
                    href="https://bodhivanajourney.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-100 hover:text-white transition-colors duration-200 block"
                  >
                    bodhivanajourney.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              ติดตามเรา
              <MessageCircle className="w-5 h-5" />
            </h3>
            <div className="flex gap-3 mb-4">
              {[
                {
                  href: "https://facebook.com/BodhivanaJourney",
                  icon: Facebook,
                  label: "Facebook",
                },
                {
                  href: "https://instagram.com/bidhivana_journey",
                  icon: Instagram,
                  label: "Instagram",
                },
                {
                  href: "https://line.me/ti/p/@BodhivanaJourney",
                  icon: MessageCircle,
                  label: "Line",
                },
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-300 group hover:scale-110 hover:rotate-12 shadow-lg hover:shadow-xl"
                  aria-label={item.label}
                >
                  <item.icon className="w-5 h-5 text-white group-hover:text-yellow-300" />
                </a>
              ))}
            </div>
            <div className="text-sm text-yellow-100 space-y-2">
              <p className="flex items-center gap-2">
                <MessageCircle className="w-3 h-3" /> 
                <span>Line: @BodhivanaJourney</span>
              </p>
              <p className="flex items-center gap-2">
                <Facebook className="w-3 h-3" /> 
                <span>FB: BodhivanaJourney</span>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="w-3 h-3" /> 
                <span>IG: @bidhivana_journey</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-yellow-700/50 mt-8 pt-8 text-center animate-fade-in-up">
          <p className="text-yellow-100 text-sm mb-4">
            © {new Date().getFullYear()} Bodhivana Journey. All rights reserved.
          </p>
          <p className="text-yellow-200 text-xs flex items-center justify-center gap-3 flex-wrap">
            <Heart className="w-3 h-3 text-red-400 fill-current" />
            <span>ทัวร์แสวงบุญอินเดีย</span>
            <span className="mx-1">|</span>
            <span>พุทธคยา</span>
            <span>•</span>
            <span>พาราณสี</span>
            <span>•</span>
            <span>นาลันทา</span>
            <span>•</span>
            <span>ราชคฤห์</span>
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(180deg);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .delay-500 {
          animation-delay: 0.5s;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }
      `}</style>
    </footer>
  );
}
