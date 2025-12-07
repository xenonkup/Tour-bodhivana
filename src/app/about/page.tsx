"use client";

import Image from "next/image";
import {
  Heart,
  Users,
  Award,
  Shield,
  Star,
  CheckCircle,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Globe,
} from "lucide-react";

// Custom Social Media Icons
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const YouTubeIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
  </svg>
);

export default function AboutPage() {
  const values = [
    {
      icon: <Heart className="w-12 h-12" />,
      title: "ใส่ใจทุกรายละเอียด",
      description: "เราดูแลทุกขั้นตอนการเดินทางของคุณด้วยความใส่ใจและเอาใจใส่",
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "จัดเองดูแลเอง",
      description: "ไม่ส่งต่อ ไม่มีเอเย่นต์คนกลาง เราดูแลคุณตั้งแต่ต้นจนจบ",
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: "ประสบการณ์มากมาย",
      description: "ทีมงานมีประสบการณ์จัดทัวร์แสวงบุญมากกว่า 10 ปี",
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "ปลอดภัย มั่นใจ",
      description: "ความปลอดภัยของคุณคือสิ่งสำคัญที่สุดสำหรับเรา",
    },
  ];

  const features = [
    "บินตรงการบินไทย ไม่ย้อนเส้นทาง",
    "พักโรงแรมมาตรฐาน สะอาด สะดวกสบาย",
    "อาหารครบทุกมื้อ อาหารไทยและอินเดียแท้",
    "พระวิทยากรบรรยายธรรมตลอดทริป",
    "อาจารย์วีนัชทำพิธีศักดิ์สิทธิ์",
    "ไกด์ท้องถิ่นผู้ชำนาญการ",
    "ไม่มีลงร้าน ไม่เสียเวลา",
    "บริการระดับ VIP ราคาเท่าทัวร์จอยกรุ๊ป",
  ];

  const socialMedia = [
    {
      name: "Facebook",
      icon: <FacebookIcon className="w-8 h-8" />,
      link: "https://www.facebook.com/Sixthsenseangel2465",
      handle: "BodhivanaJourney",
      color: "bg-blue-600 hover:bg-blue-700",
    },
    {
      name: "YouTube",
      icon: <YouTubeIcon className="w-8 h-8" />,
      link: "https://www.youtube.com/@BodhivanaJourney",
      handle: "@BodhivanaJourney",
      color: "bg-red-600 hover:bg-red-700",
    },
    {
      name: "Instagram",
      icon: <InstagramIcon className="w-8 h-8" />,
      link: "https://www.instagram.com/bodhivana_journey?igsh=cGg4MGlwMzB4MHNp",
      handle: "@bodhivana_journey",
      color: "bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:from-purple-700 hover:via-pink-700 hover:to-orange-600",
    },
    {
      name: "TikTok",
      icon: <TikTokIcon className="w-8 h-8" />,
      link: "https://www.tiktok.com/@BodhivanaJourney",
      handle: "@BodhivanaJourney",
      color: "bg-black hover:bg-gray-800",
    },
  ];

  const contactInfo = [
    {
      icon: <Phone className="w-8 h-8" />,
      title: "โทรศัพท์",
      detail: "094-424-9595",
      link: "tel:0944249595",
    },
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Line",
      detail: "@BodhivanaJourney",
      link: "https://line.me/ti/p/@BodhivanaJourney",
    },
    {
      icon: <Mail className="w-8 h-8" />,
      title: "Email",
      detail: "bodhivanajourney@gmail.com",
      link: "mailto:bodhivanajourney@gmail.com",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Website",
      detail: "bodhivanajourney.com",
      link: "https://bodhivanajourney.com",
    },
  ];

  return (
    <div className="min-h-screen w-full">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:py-20 bg-gradient-to-br from-yellow-50 via-red-50 to-yellow-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-6 md:mb-8">
              <Image
                src="/assets/Logo/logoNav.png"
                alt="Bodhivana Journey"
                width={120}
                height={120}
                className="mx-auto mb-4 md:mb-6 w-20 h-20 md:w-[120px] md:h-[120px]"
              />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-amber-900 mb-4 md:mb-6">
              Bodhivana Journey
            </h1>
            <p className="text-xl sm:text-2xl text-red-700 mb-4 md:mb-6">
              เส้นทางแห่งศรัทธา สู่ดินแดนพุทธภูมิ
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed px-2">
              เราคือผู้เชี่ยวชาญด้านการจัดทัวร์แสวงบุญอินเดีย ด้วยประสบการณ์กว่า
              10 ปี เราเข้าใจความต้องการของผู้แสวงบุญทุกท่าน
              และมุ่งมั่นที่จะมอบประสบการณ์ การเดินทางที่ดีที่สุดให้กับคุณ
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-900 text-center mb-8 md:mb-12">
            ทำไมต้องเลือกเรา
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-yellow-50 to-red-50 p-6 md:p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="text-amber-600 flex justify-center mb-3 md:mb-4 [&>svg]:w-10 [&>svg]:h-10 md:[&>svg]:w-12 md:[&>svg]:h-12">
                  {value.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold text-amber-900 mb-2 md:mb-3">
                  {value.title}
                </h3>
                <p className="text-sm md:text-base text-gray-700">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-yellow-50 to-red-50">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-900 text-center mb-8 md:mb-12">
            จุดเด่นของเรา
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-3 md:gap-4 bg-white p-4 md:p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-green-600 shrink-0 mt-0.5" />
                <p className="text-base md:text-lg text-gray-800">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-900 text-center mb-8 md:mb-12">
            บรรยากาศการเดินทาง
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-lg md:rounded-xl overflow-hidden shadow-xl md:shadow-2xl">
              <video
                controls
                className="w-full h-full"
                poster="/assets/images/582709343_1285148946961204_668144394283970188_n.jpg"
              >
                <source
                  src="/assets/videos/e6c39cfe-aeda-455a-86b8-a558d14cbe65.mp4"
                  type="video/mp4"
                />
                เบราว์เซอร์ของคุณไม่รองรับการเล่นวิดีโอ
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-900 text-center mb-8 md:mb-12">
            ภาพบรรยากาศจากทริปที่ผ่านมา
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 max-w-6xl mx-auto">
            {[
              "/assets/images/582709343_1285148946961204_668144394283970188_n.jpg",
              "/assets/images/583747762_1285149203627845_7559141262816764825_n.jpg",
              "/assets/images/584405390_1285134466962652_7301896481340793481_n.jpg",
              "/assets/images/584474855_1285149286961170_5001716167371851407_n.jpg",
              "/assets/images/63558.jpg",
              "/assets/images/63627.jpg",
            ].map((img, index) => (
              <div
                key={index}
                className="relative h-40 sm:h-56 md:h-80 rounded-lg md:rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Image
                  src={img}
                  alt={`Gallery ${index + 1}`}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-900 text-center mb-8 md:mb-12">
            ทีมงานของเรา
          </h2>
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-amber-50 to-orange-50 p-5 sm:p-6 md:p-8 rounded-xl shadow-lg">
            <div className="text-center mb-6 md:mb-8">
              <h3 className="text-xl md:text-2xl font-bold text-amber-900 mb-3 md:mb-4">
                พระวิทยากร & อาจารย์วีนัช
              </h3>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                พระวิทยากรผู้ทรงคุณวุฒิจะบรรยายธรรมและนำสวดมนต์ไหว้พระตลอดการเดินทาง
                พร้อมด้วยอาจารย์วีนัชที่จะทำพิธีศักดิ์สิทธิ์ ถวายฉัตร บายศรี
                และดอกไม้นานาพรรณ ณ พระแท่นวัชรอาสน์และต้นพระศรีมหาโพธิ์
                โดยใช้ฤกษ์ยามมงคล
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6 mt-6 md:mt-8">
              <div className="text-center">
                <Star className="w-8 h-8 md:w-12 md:h-12 text-amber-600 mx-auto mb-2 md:mb-3" />
                <p className="font-semibold text-gray-800 text-sm md:text-base">ไกด์ท้องถิ่น</p>
                <p className="text-xs md:text-sm text-gray-600">ผู้ชำนาญการ</p>
              </div>
              <div className="text-center">
                <Users className="w-8 h-8 md:w-12 md:h-12 text-amber-600 mx-auto mb-2 md:mb-3" />
                <p className="font-semibold text-gray-800 text-sm md:text-base">ทีมงานมืออาชีพ</p>
                <p className="text-xs md:text-sm text-gray-600">ดูแลตลอดทริป</p>
              </div>
              <div className="text-center">
                <Heart className="w-8 h-8 md:w-12 md:h-12 text-amber-600 mx-auto mb-2 md:mb-3" />
                <p className="font-semibold text-gray-800 text-sm md:text-base">บริการด้วยใจ</p>
                <p className="text-xs md:text-sm text-gray-600">ใส่ใจทุกรายละเอียด</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="relative max-w-6xl mx-auto rounded-xl overflow-hidden">
            {/* Background Image */}
            <Image
              src="/assets/images/unnamed.png"
              alt="ติดตามเราได้ที่ - Social Media"
              width={1200}
              height={600}
              className="w-full h-auto"
            />
            {/* 4 Social Media Cards Overlay - Right Side Only */}
            <div className="absolute top-0 right-0 bottom-0 w-2/3 grid grid-cols-2 grid-rows-2 gap-2 md:gap-3 p-2 md:p-4">
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/Sixthsenseangel2465"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all duration-300 border border-white/30"
                >
                  <div className="bg-white rounded-full p-2 md:p-4 mb-1 md:mb-2">
                    <FacebookIcon className="w-6 h-6 md:w-10 md:h-10 text-[#5a3825]" />
                  </div>
                  <span className="text-white font-semibold text-xs md:text-base mb-1">Facebook</span>
                  <span className="bg-white text-[#5a3825] px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-medium">Click</span>
                </a>
                {/* YouTube */}
                <a
                  href="https://www.youtube.com/@BodhivanaJourney"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all duration-300 border border-white/30"
                >
                  <div className="bg-white rounded-lg p-2 md:p-4 mb-1 md:mb-2">
                    <YouTubeIcon className="w-6 h-6 md:w-10 md:h-10 text-[#5a3825]" />
                  </div>
                  <span className="text-white font-semibold text-xs md:text-base mb-1">Youtube</span>
                  <span className="bg-white text-[#5a3825] px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-medium">Click</span>
                </a>
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/bodhivana_journey?igsh=cGg4MGlwMzB4MHNp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all duration-300 border border-white/30"
                >
                  <div className="border-2 md:border-3 border-white rounded-xl p-2 md:p-3 mb-1 md:mb-2">
                    <InstagramIcon className="w-6 h-6 md:w-10 md:h-10 text-white" />
                  </div>
                  <span className="text-white font-semibold text-xs md:text-base mb-1">Instagram</span>
                  <span className="bg-white text-[#5a3825] px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-medium">Click</span>
                </a>
                {/* TikTok */}
                <a
                  href="https://www.tiktok.com/@BodhivanaJourney"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all duration-300 border border-white/30"
                >
                  <div className="border-2 md:border-3 border-white rounded-full p-2 md:p-3 mb-1 md:mb-2">
                    <TikTokIcon className="w-6 h-6 md:w-10 md:h-10 text-white" />
                  </div>
                  <span className="text-white font-semibold text-xs md:text-base mb-1">Tiktok</span>
                  <span className="bg-white text-[#5a3825] px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-medium">Click</span>
                </a>
              </div>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-900 text-center mb-8 md:mb-12">
            ติดต่อเรา
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-6xl mx-auto">
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 sm:p-6 md:p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center hover:scale-105"
              >
                <div className="text-amber-600 flex justify-center mb-2 md:mb-4 [&>svg]:w-6 [&>svg]:h-6 md:[&>svg]:w-8 md:[&>svg]:h-8">
                  {info.icon}
                </div>
                <h3 className="text-sm md:text-lg font-bold text-amber-900 mb-1 md:mb-2">
                  {info.title}
                </h3>
                <p className="text-gray-700 text-xs md:text-base break-all">{info.detail}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Additional Info */}
          <div className="space-y-4 md:space-y-8 max-w-2xl mx-auto">
            {/* Office Hours */}
            <div className="bg-white p-5 sm:p-6 md:p-8 rounded-xl shadow-lg">
              <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
                <Clock className="w-6 h-6 md:w-8 md:h-8 text-amber-600" />
                <h3 className="text-xl md:text-2xl font-bold text-amber-900">เวลาทำการ</h3>
              </div>
              <div className="space-y-2 md:space-y-3 text-gray-700 text-sm md:text-base">
                <p className="flex justify-between">
                  <span className="font-semibold">จันทร์ - ศุกร์:</span>
                  <span>09:00 - 18:00 น.</span>
                </p>
                <p className="flex justify-between">
                  <span className="font-semibold">เสาร์ - อาทิตย์:</span>
                  <span>09:00 - 17:00 น.</span>
                </p>
                <p className="text-xs md:text-sm text-amber-700 mt-3 md:mt-4">
                  * สามารถติดต่อทาง Line ได้ตลอด 24 ชั่วโมง
                </p>
              </div>
            </div>

            {/* Quick Contact */}
            <div className="bg-gradient-to-br from-[#B8860B] to-[#8B1538] text-white p-5 sm:p-6 md:p-8 rounded-xl shadow-lg">
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">ติดต่อด่วน</h3>
              <p className="mb-4 md:mb-6 text-sm md:text-base">ต้องการคำปรึกษาทันที? โทรหาเราได้เลย!</p>
              <a
                href="tel:0944249595"
                className="block bg-white text-amber-700 text-center py-3 md:py-4 rounded-lg font-bold text-lg md:text-xl hover:bg-amber-50 transition-all duration-300"
              >
                <Phone className="w-5 h-5 md:w-6 md:h-6 inline mr-2" />
                094-424-9595
              </a>
            </div>

            {/* Booking Info */}
            <div className="bg-white p-5 sm:p-6 md:p-8 rounded-xl shadow-lg">
              <h3 className="text-xl md:text-2xl font-bold text-amber-900 mb-4 md:mb-6">
                ข้อมูลการจองทัวร์
              </h3>
              <div className="space-y-2 md:space-y-3 text-gray-700 text-sm md:text-base">
                <p className="flex items-start gap-2 md:gap-3">
                  <span className="text-amber-600 font-bold">✓</span>
                  <span>จองล่วงหน้าอย่างน้อย 30 วัน</span>
                </p>
                <p className="flex items-start gap-2 md:gap-3">
                  <span className="text-amber-600 font-bold">✓</span>
                  <span>มัดจำ 10,000 บาท/ท่าน</span>
                </p>
                <p className="flex items-start gap-2 md:gap-3">
                  <span className="text-amber-600 font-bold">✓</span>
                  <span>ชำระเงินส่วนที่เหลือก่อนเดินทาง 15 วัน</span>
                </p>
                <p className="flex items-start gap-2 md:gap-3">
                  <span className="text-amber-600 font-bold">✓</span>
                  <span>จองวันนี้ รับฟรี! เช็กดวงตลอดทริป</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
