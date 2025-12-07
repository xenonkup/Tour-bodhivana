"use client";

import Image from "next/image"
import Link from "next/link"
import { Calendar, Plane, MapPin, ArrowRight } from 'lucide-react'

export default function ProgramsPage() {
  const programs = [
    {
      id: "bodhgaya-varanasi",
      title: "พุทธคยา ~ พาราณสี",
      subtitle: "2 สังเวชนียสถาน",
      description: "ตามรอยบาทพระศาสดา เยือนดินแดนแห่งศรัทธา",
      duration: "5 วัน 4 คืน",
      airline: "การบินไทย GT327/GT328",
      meals: "12 มื้อ",
      luggage: "23 kg",
      image: "/assets/images/63558.jpg",
      highlights: [
        "วัดมหาโพธิ์ สถานที่ตรัสรู้",
        "แม่น้ำคงคา ล่องเรือชมพิธีอารตี",
        "สารนาถ สถานที่แสดงปฐมเทศนา",
        "มหาวิทยาลัยนาลันทา มหาวิทยาลัยสงฆ์แห่งแรกของโลก",
        "เขาคิชฌกูฏ พระคันธกุฎี",
        "วัดเวฬุวัน วัดแห่งแรกในพระพุทธศาสนา",
        "หมู่บ้านนางสุชาดา ผู้ถวายข้าวมธุปายาส",
        "หลวงพ่อดำ พระพุทธรูปศักดิ์สิทธิ์"
      ],
      dates: [
        "15-19 ธ.ค. 2568",
        "12-16 ม.ค. 2569",
        "11-15 ก.พ. 2569",
        "10-14 มี.ค. 2569"
      ],
      color: "from-amber-600 to-red-700"
    },
    {
      id: "india-nepal-4-sites",
      title: "อินเดีย - เนปาล",
      subtitle: "ครบ 4 สังเวชนียสถาน",
      description: "ดินแดนพุทธภูมิ ตามรอยบาทพระศาสดา",
      duration: "8 วัน 7 คืน",
      airline: "การบินไทย GT327/GT328",
      meals: "12 มื้อ",
      luggage: "23 kg",
      image: "/assets/images/66396.jpg",
      highlights: [
        "พุทธคยา สถานที่ตรัสรู้",
        "ลุมพินี สถานที่ประสูติ",
        "สารนาถ สถานที่แสดงปฐมเทศนา",
        "กุสินารา สถานที่ปรินิพพาน",
        "ไวสาลี กุฎาคารศาลา วัดป่ามหาวัน",
        "สาวัตถี วัดเชตวันมหาวิหาร",
        "ราชคฤห์ เขาคิชกูฏ พระคันธกุฎี",
        "แม่น้ำคงคา ล่องเรือชมพิธีกรรม"
      ],
      dates: [
        "สอบถามวันเดินทาง"
      ],
      color: "from-red-700 to-amber-600"
    },
    {
      id: "mumbai-pune-ganesha",
      title: "มุมไบ ปูเณ่ พระพิฆเนศ",
      subtitle: "ออรังคาบัด อชันต้า เอลโลร่า",
      description: "มหานครยิ่งใหญ่แห่งเอเชียใต้ ถ้ำมรดกโลก",
      duration: "6 วัน 5 คืน",
      airline: "การบินไทย TG317/TG318",
      meals: "12 มื้อ",
      image: "/assets/images/66607.jpg",
      highlights: [
        "พระพิฆเนศวรสิทธิวินายัค คู่เมืองมุมไบ",
        "องค์ดั๊กชูเศรษฐ์ ฮาลไว คณปติ พระคเณศวรที่ร่ำรวยที่สุด",
        "ถ้ำเอลโลร่า มรดกโลก 3 ศาสนา พุทธ ฮินดู เชน",
        "ถ้ำอชันต้า มรดกโลกทางพุทธศิลป์",
        "Mini Taj Mahal (Bibi Ka Maqbara)",
        "พระแม่ลักษมีหน้าทอง แห่งความอุดมทรัพย์",
        "Gateway of India ประตูสู่อินเดีย",
        "เทวสถานศรีวรทาวินายัก และศรีบัลลาเลศวร"
      ],
      dates: [
        "สอบถามวันเดินทาง"
      ],
      color: "from-amber-600 to-red-700"
    }
  ]

  return (
    <div className="min-h-screen w-full">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-amber-900 mb-6">
            โปรแกรมทัวร์แสวงบุญ
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-4">
            ตามรอยบาทพระศาสดา เยือนดินแดนแห่งศรัทธา
          </p>
          <p className="text-lg text-gray-600">
            เลือกโปรแกรมที่เหมาะกับคุณ
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {programs.map((program) => (
              <div
                key={program.id}
                className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-amber-200 flex flex-col"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${program.color} opacity-20`}></div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Title */}
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 min-h-[64px]">
                      {program.title}
                    </h3>
                    <p className="text-lg text-red-700 font-semibold">
                      {program.subtitle}
                    </p>
                    <p className="text-gray-600 mt-2 min-h-[48px]">
                      {program.description}
                    </p>
                  </div>

                  {/* Info */}
                  <div className="flex flex-wrap gap-3 mb-4">
                    <div className="flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-full border border-amber-200">
                      <Calendar className="w-4 h-4 text-amber-700" />
                      <span className="text-sm font-medium text-gray-700">{program.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-red-50 px-4 py-2 rounded-full border border-red-200">
                      <Plane className="w-4 h-4 text-red-700" />
                      <span className="text-sm font-medium text-gray-700">{program.airline}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-4 flex-grow">
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-red-700" />
                      ไฮไลท์
                    </h4>
                    <ul className="space-y-1 min-h-[96px]">
                      {program.highlights.slice(0, 4).map((highlight, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className="text-red-700 mt-1">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Dates */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm">กำหนดการเดินทาง</h4>
                    <div className="flex flex-wrap gap-2 min-h-[32px]">
                      {program.dates.slice(0, 3).map((date, index) => (
                        <span
                          key={index}
                          className="text-xs bg-amber-50 text-amber-900 px-3 py-1 rounded-full border border-amber-200"
                        >
                          {date}
                        </span>
                      ))}
                      {program.dates.length > 3 && (
                        <span className="text-xs bg-amber-50 text-amber-900 px-3 py-1 rounded-full border border-amber-200">
                          +{program.dates.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link href={`/programs/${program.id}`} className="mt-auto">
                    <button className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white py-3 rounded-full font-semibold hover:shadow-lg hover:from-amber-600 hover:to-yellow-700 transition-all duration-300 flex items-center justify-center gap-2 group">
                      ดูรายละเอียด
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-red-700 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            พร้อมออกเดินทางแสวงบุญแล้วหรือยัง?
          </h2>
          <p className="text-xl mb-10">
            สอบถามข้อมูลเพิ่มเติมหรือจองทัวร์ได้เลย
          </p>
          <Link href="/about">
            <button className="bg-gradient-to-r from-amber-500 to-yellow-600 text-white px-12 py-5 rounded-full text-xl font-semibold hover:from-amber-600 hover:to-yellow-700 transition-all duration-300 shadow-2xl hover:scale-105">
              ติดต่อเรา
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
