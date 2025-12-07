"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Phone,
  CheckCircle,
  Users,
  Plane,
  Clock,
  MessageCircle,
} from "lucide-react";

export default function HomePage() {
  const tourDates = [
    "15-19 ธ.ค. 2568",
    "12-16 ม.ค. 2569",
    "11-15 ก.พ. 2569",
    "10-14 มี.ค. 2569",
  ];

  const highlights = [
    "พุทธคยา - สถานที่ตรัสรู้ของพระพุทธเจ้า",
    "พาราณสี - ชมพิธีคงคาอารตี ล่องเรือแม่น้ำคงคา",
    "นาลันทา - มหาวิทยาลัยพุทธศาสนาโบราณ",
    "ราชคฤห์ - เขาคิชฌกูฏ ถ้ำพระโมคคัลลานะ",
  ];

  const services = [
    "บินตรงการบินไทย ไม่ย้อนเส้นทาง",
    "พักโรงแรมมาตรฐาน ห้องละ 2 ท่าน",
    "อาหารครบทุกมื้อ อาหารไทย & อินเดีย",
    "Free E-Visa 30 วัน",
    "พระวิทยากรบรรยายธรรมตลอดทริป",
    "ไม่มีลงร้าน บริการ VIP",
  ];

  const stats = [
    {
      label: "ผู้ร่วมแสวงบุญ",
      value: "1,200+",
      description: "ประสบการณ์ตรงกว่า 12 ปี",
      icon: Users,
    },
    {
      label: "เที่ยวบินพิเศษ",
      value: "TG 310/311",
      description: "บินตรง การบินไทย",
      icon: Plane,
    },
    {
      label: "ดูแลตลอดทริป",
      value: "24/7",
      description: "ทีมงานไทย-อินเดีย",
      icon: Clock,
    },
  ];

  const itinerary = [
    {
      day: "Day 1",
      title: "กรุงเทพฯ - พุทธคยา",
      detail: "ออกเดินทางเช้า ถึงพุทธคยา ทำวัตรเย็น ณ โพธิบัลลังก์",
    },
    {
      day: "Day 2",
      title: "พุทธคยา",
      detail: "เวียนเทียนใต้ต้นพระศรีมหาโพธิ์ เยี่ยมชมวัดไทยพุทธคยา",
    },
    {
      day: "Day 3",
      title: "ราชคฤห์ - นาลันทา",
      detail: "ขึ้นเขาคิชกูฏ นมัสการถ้ำพระโมคคัลลานะ ต่อด้วยมหาวิทยาลัยนาลันทา",
    },
    {
      day: "Day 4",
      title: "พาราณสี",
      detail: "ล่องเรือแม่น้ำคงคา ชมพิธีคงคาอารตี พร้อมเดินตลาดโบราณ",
    },
    {
      day: "Day 5",
      title: "สารนาถ - กรุงเทพฯ",
      detail: "เยี่ยมชมสังเวชนียสถาน สารนาถ ก่อนบินกลับสู่ไทย",
    },
  ];

  const faqs = [
    {
      question: "รวมค่าวีซ่าและประกันเดินทางหรือไม่?",
      answer:
        "แพ็กเกจนี้รวม E-Visa อินเดีย 30 วัน และประกันการเดินทาง วงเงินคุ้มครองสูงสุด 2,000,000 บาท",
    },
    {
      question: "อาหารระหว่างทัวร์เป็นแบบไหน?",
      answer:
        "มีเชฟไทยดูแลเมนูทุกมื้อ สลับอาหารไทยและอินเดีย พร้อมผลไม้และของว่าง",
    },
    {
      question: "มีทีมงานดูแลผู้สูงอายุหรือไม่?",
      answer:
        "มีทีมพยาบาลและสตาฟคอยดูแล รวมทั้งเก้าอี้รถเข็นและบริการพิเศษเมื่อแจ้งล่วงหน้า",
    },
  ];

  const testimonials = [
    {
      name: "คุณอรพิชา - กรุงเทพฯ",
      quote:
        "ทุกช่วงเวลาได้รับการดูแลอย่างมืออาชีพ ได้ปฏิบัติธรรมเต็มอิ่มและสุขใจที่สุด",
    },
    {
      name: "คุณสุเมธ - ขอนแก่น",
      quote:
        "ไกด์และพระวิทยากรเล่าเรื่องลึกซึ้ง ทำให้เส้นทางมีความหมายมากขึ้นหลายเท่า",
    },
    {
      name: "คุณจิตรา - เชียงใหม่",
      quote:
        "ประทับใจการจัดการทุกขั้น ตั้งแต่สนามบิน โรงแรม อาหาร จนถึงสถานที่ศักดิ์สิทธิ์",
    },
  ];

  return (
    <div className="min-h-screen w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-4">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/assets/images/baner.png"
            alt="Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <div className="w-full max-w-7xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <Image
              src="/assets/Logo/logoNav.png"
              alt="Bodhivana Journey"
              width={150}
              height={150}
              className="mx-auto mb-6"
              priority
            />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
            ทัวร์แสวงบุญอินเดีย
          </h1>
          <h2 className="text-2xl md:text-4xl text-yellow-200 mb-8 font-semibold drop-shadow-md">
            พุทธคยา - พาราณสี - นาลันทา - ราชคฤห์
          </h2>
          <p className="text-xl md:text-2xl text-white mb-4 font-medium drop-shadow-md">
            5 วัน 4 คืน | เส้นทางแห่งศรัทธา
          </p>
          <p className="text-4xl md:text-6xl font-bold text-yellow-300 mb-10 drop-shadow-lg">
            37,899 บาท/ท่าน
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/programs">
              <button className="w-full cursor-pointer sm:w-auto bg-[#DAA520] text-white px-10 py-4 rounded-full text-xl font-semibold hover:bg-[#B8860B] transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105">
                ดูโปรแกรมทัวร์
              </button>
            </Link>
            <Link href="/about">
              <button className="w-full cursor-pointer sm:w-auto bg-white text-[#B8860B] border-2 border-[#DAA520] px-10 py-4 rounded-full text-xl font-semibold hover:bg-yellow-50 transition-all duration-300 shadow-xl hover:scale-105">
                จองทัวร์เลย
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-5 border border-yellow-100 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 bg-linear-to-br from-yellow-50 to-red-50"
              >
                <div className="p-4 rounded-2xl bg-white shadow-inner">
                  <item.icon className="w-8 h-8 text-red-600" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-yellow-900">
                    {item.value}
                  </p>
                  <p className="text-lg font-semibold text-red-700">
                    {item.label}
                  </p>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 via-red-50 to-yellow-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
              ชมวีดีโอทริปแสวงบุญ
            </h2>
            <p className="text-xl text-gray-600">
              สัมผัสบรรยากาศการเดินทางจริง
            </p>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-2xl max-w-md md:max-w-5xl mx-auto">
            <video
              className="w-full aspect-[9/16] md:aspect-video"
              controls
              poster="/assets/images/582709343_1285148946961204_668144394283970188_n.jpg"
            >
              <source
                src="/assets/videos/e6c39cfe-aeda-455a-86b8-a558d14cbe65.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* Tour Dates Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-yellow-900 mb-4">
              กำหนดการเดินทาง
            </h2>
            <p className="text-xl text-gray-600">
              จัดเพียงไม่กี่รอบเท่านั้น! จองด่วน
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tourDates.map((date, index) => (
              <div
                key={index}
                className="bg-linear-to-br from-yellow-50 to-red-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-yellow-200 hover:scale-105"
              >
                <Calendar className="w-14 h-14 text-yellow-600 mx-auto mb-4" />
                <p className="text-2xl font-bold text-center text-yellow-900">
                  {date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 via-red-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
              จุดไฮไลต์เส้นทางศรัทธา
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-start gap-4 bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <MapPin className="w-10 h-10 text-red-600 shrink-0 mt-1" />
                <p className="text-xl text-gray-800 font-medium">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Itinerary Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
              ไทม์ไลน์ทริป 5 วัน 4 คืน
            </h2>
            <p className="text-lg text-gray-600">
              เตรียมใจ เตรียมกาย ทุกช่วงเวลาออกแบบเพื่อการแสวงบุญอย่างแท้จริง
            </p>
          </div>

          <div className="space-y-8">
            {itinerary.map((item, idx) => (
              <div
                key={idx}
                className="relative flex flex-col md:flex-row md:items-center gap-6 bg-linear-to-r from-amber-50 to-white border border-amber-100 p-8 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="md:w-1/5">
                  <p className="text-sm uppercase tracking-widest text-red-600 font-semibold">
                    {item.day}
                  </p>
                  <p className="text-2xl font-bold text-amber-900">
                    {item.title}
                  </p>
                </div>
                <div className="md:flex-1 text-lg text-gray-700">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
              บรรยากาศการเดินทาง
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group">
              <Image
                src="/assets/images/582709343_1285148946961204_668144394283970188_n.jpg"
                alt="พุทธคยา"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group">
              <Image
                src="/assets/images/583747762_1285149203627845_7559141262816764825_n.jpg"
                alt="นาลันทา"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group">
              <Image
                src="/assets/images/584405390_1285134466962652_7301896481340793481_n.jpg"
                alt="พาราณสี"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-[#6E0F10] to-[#8B1538] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              บริการแบบ One-Stop Service
            </h2>
            <p className="text-2xl">จัดเองดูแลเอง ไม่ส่งต่อ</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex items-start gap-4 bg-white/10 backdrop-blur-sm p-8 rounded-2xl hover:bg-white/20 transition-all duration-300"
              >
                <CheckCircle className="w-8 h-8 shrink-0 mt-1" />
                <p className="text-xl">{service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
              เสียงจากผู้ร่วมทริป
            </h2>
            <p className="text-lg text-gray-600">ความประทับใจที่อยากบอกต่อ</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((item, idx) => (
              <div
                key={idx}
                className="border border-yellow-100 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 bg-gradient-to-b from-yellow-50 to-white"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-white shadow-inner">
                    <MessageCircle className="w-8 h-8 text-red-600" />
                  </div>
                  <p className="text-lg font-semibold text-amber-900">
                    {item.name}
                  </p>
                </div>
                <p className="text-gray-700 leading-relaxed">“{item.quote}”</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 to-red-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-3">
              คำถามที่พบบ่อย
            </h2>
            <p className="text-lg text-gray-600">
              ตอบครบทุกข้อสงสัยก่อนออกเดินทาง
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((item, idx) => (
              <details
                key={idx}
                className="bg-white border border-amber-100 rounded-3xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <summary className="cursor-pointer text-xl font-semibold text-amber-900 flex items-center justify-between gap-4">
                  {item.question}
                  <span className="text-red-500 text-2xl leading-none">+</span>
                </summary>
                <p className="mt-4 text-gray-700 text-lg leading-relaxed">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-yellow-50 to-red-50">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-amber-900 mb-8">
            พร้อมเดินทางสู่เส้นทางแห่งศรัทธา?
          </h2>
          <p className="text-2xl text-gray-700 mb-10">
            จองวันนี้ ออกตั๋วเครื่องบินทันที | เหลือไม่กี่ที่!
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-10">
            <div className="flex items-center gap-3">
              <Phone className="w-10 h-10 text-red-600" />
              <a
                href="tel:0944249595"
                className="text-3xl font-bold text-yellow-900 hover:text-red-600 transition-colors"
              >
                094-424-9595
              </a>
            </div>
          </div>

          <Link href="/about">
            <button className="bg-[#DAA520] text-white px-14 py-6 rounded-full text-2xl font-semibold hover:bg-[#B8860B] transition-all duration-300 shadow-2xl hover:shadow-3xl hover:scale-105">
              สอบถาม & จองทัวร์
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
