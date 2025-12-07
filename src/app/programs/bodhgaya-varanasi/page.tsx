"use client";

import Image from "next/image"
import Link from "next/link"
import { Calendar, CheckCircle, Plane, Clock, Utensils, Hotel, ArrowLeft, MapPin } from 'lucide-react'

export default function BodhgayaVaranasiPage() {
  const itinerary = [
    {
      day: "Day 1",
      title: "สุวรรณภูมิ กรุงเทพฯ → พุทธคยา อินเดีย",
      highlights: "หมู่บ้านนางสุชาดา • แม่น้ำเนรัญชรา • วัดมหาโพธิ์",
      activities: [
        "09.00 น. พร้อมกันที่สนามบินสุวรรณภูมิ อาคารผู้โดยสารขาออก ประตู 2 เคาน์เตอร์ Row D ชั้น 4",
        "11.30 น. ออกเดินทางสู่เมืองพุทธคยา โดยเที่ยวบิน GT327",
        "12.45 น. เดินทางถึงสนามบินคยา ประเทศอินเดีย (เวลาท้องถิ่นอินเดียช้ากว่าไทยประมาณ 1.30 ชั่วโมง)",
        "เยี่ยมชมหมู่บ้านนางสุชาดา (Sujata Village) ผู้ถวายข้าวมธุปายาสแด่พระพุทธเจ้าก่อนตรัสรู้",
        "ผ่านชมแม่น้ำเนรัญชรา (Niranjana River) ปัจจุบันเรียกว่า Falgu River",
        "18.00 น. รับประทานอาหารเย็น ณ ห้องอาหารไทย",
        "สักการะวัดมหาโพธิ์ (Mahabodhi Temple) สถานที่ตรัสรู้ มรดกโลกทางวัฒนธรรม",
        "นมัสการต้นพระศรีมหาโพธิ์ ต้นไม้แห่งการตรัสรู้ มีทั้งหมด 4 ต้น"
      ]
    },
    {
      day: "Day 2",
      title: "ราชคฤห์ → นาลันทา",
      highlights: "วัดเวฬุวัน • เขาคิชฌกูฏ • ที่คุมขังพระเจ้าพิมพิสาร • มหาวิทยาลัยนาลันทา • หลวงพ่อดำ",
      activities: [
        "เดินทางสู่เมืองราชคฤห์ เมืองหลวงแห่งแคว้นมคธ \"เบญจคีรีนคร\" (5 ภูเขาล้อมรอบ)",
        "สักการะวัดเวฬุวันมหาวิหาร (Venuvan Vihara) วัดแห่งแรกในพระพุทธศาสนา",
        "สถานที่พระพุทธเจ้าแสดงโอวาทปาติโมกข์แก่พระสาวก 1,250 รูป",
        "ขึ้นเขาคิชฌกูฏ (Girdhkut Cave) ใช้เวลาเดินทางประมาณ 2 ชั่วโมง",
        "นมัสการพระคันธกุฎี ที่ประทับของพระพุทธเจ้าก่อนเสด็จดับขันธปรินิพพาน",
        "ชมที่คุมขังพระเจ้าพิมพิสาร (Bimbisara Jail) จุดชมวิวพระคันธกุฎีบนยอดเขา",
        "12.00 น. รับประทานอาหารกลางวัน ณ โรงแรม",
        "เยือนมหาวิทยาลัยนาลันทา (Nalanda University) มหาวิทยาลัยสงฆ์แห่งแรกของโลก",
        "สร้างสมัยพระเจ้าอโศกมหาราช สอนพุทธปรัชญา พระไตรปิฎก วรรณคดี แพทยศาสตร์",
        "สักการะหลวงพ่อดำ พระพุทธรูปศักดิ์สิทธิ์ด้านรักษาโรค องค์เดียวที่รอดจากการทำลาย"
      ]
    },
    {
      day: "Day 3",
      title: "พาราณสี → สารนาถ",
      highlights: "สารนาถ • พิพิธภัณฑ์สารนาถ • ล่องเรือแม่น้ำคงคา • พิธีคงคาอารตี",
      activities: [
        "เดินทางสู่เมืองพาราณสี (ใช้เวลา 6-7 ชั่วโมง) เมืองเก่าแก่กว่า 4,000 ปี",
        "เมืองที่มีผู้อยู่อาศัยต่อเนื่องยาวนานที่สุดในโลก",
        "เที่ยง รับประทานอาหารกลางวัน ณ ห้องอาหารของโรงแรม",
        "สักการะสังเวชนียสถานสารนาถ (Sarnath) ป่าอิสิปตนมฤคทายวัน",
        "สถานที่แสดงปฐมเทศนาโปรดปัญจวัคคีย์",
        "ชมธรรมเมกสถูป ศิลปะยุคคุปตะ สร้างสมัยพระเจ้าอโศก",
        "เยี่ยมชมพิพิธภัณฑ์สารนาถ (Archaeological Museum) สร้าง ค.ศ.1905",
        "พิพิธภัณฑ์เก่าแก่ที่สุดของกรมโบราณคดีอินเดีย",
        "ล่องเรือแม่น้ำคงคา ชมความงามของเมืองพาราณสี",
        "ชมพิธีคงคาอารตี (Ganga Aarti) พิธีบูชาไฟอันศักดิ์สิทธิ์",
        "พิเศษ! ลอยกระทงดอกไม้ขอพรพระแม่คงคา"
      ]
    },
    {
      day: "Day 4",
      title: "พาราณสี → พุทธคยา",
      highlights: "วัดไทย • วัดมหาโพธิ์ • ปฏิบัติธรรม",
      activities: [
        "เดินทางกลับสู่เมืองพุทธคยา (ใช้เวลาประมาณ 6-7 ชั่วโมง)",
        "เที่ยง รับประทานอาหารกลางวัน ณ วัดไทย",
        "ชมศาสนสถานภายในวัดไทย ศาลาการเปรียญ กุฏิกรรมฐาน",
        "วัดตั้งอยู่ระหว่างเมืองพาราณสีและพุทธคยา เพื่อเผยแผ่พระพุทธศาสนา",
        "นมัสการวัดมหาโพธิ์ ปฏิบัติธรรม ณ ใต้ต้นศรีมหาโพธิ์",
        "เย็น รับประทานอาหารเย็น ณ ห้องอาหารของโรงแรม",
        "ช้อปปิ้งของที่ระลึกตามอัธยาศัย"
      ]
    },
    {
      day: "Day 5",
      title: "พุทธคยา → สุวรรณภูมิ กรุงเทพฯ",
      highlights: "ถวายดอกไม้ • ถวายฉัตร บายศรี • ผ้าห่มองค์พระ",
      activities: [
        "นมัสการวัดมหาโพธิ์ครั้งสุดท้าย ปฏิบัติธรรม ณ ใต้ต้นศรีมหาโพธิ์",
        "ร่วมถวายดอกไม้นานาพรรณ ณ พระแท่นวัชรอาสน์ ต้นพระศรีมหาโพธิ์",
        "ร่วมถวายฉัตรและผ้าห่มองค์พระพุทธเมตตา",
        "เดินทางสู่สนามบินคยา ประเทศอินเดีย",
        "13.40 น. ออกเดินทางกลับกรุงเทพฯ โดยเที่ยวบิน GT328",
        "17.55 น. เดินทางถึงสนามบินดอนเมือง โดยสวัสดิภาพ"
      ]
    }
  ]

  const included = [
    "ตั๋วเครื่องบินไป-กลับ การบินไทย (GT327/GT328)",
    "โรงแรมมาตรฐานอินเดีย พักห้องละ 2 ท่าน",
    "รถโค้ชปรับอากาศตลอดการเดินทาง",
    "อาหารครบ 12 มื้อ (อาหารไทย & อินเดีย)",
    "น้ำหนักกระเป๋า 23 kg",
    "ไกด์ท้องถิ่นผู้ชำนาญการ",
    "ถวายดอกไม้ ฉัตร บายศรี ผ้าห่มองค์พระ",
    "กระทงดอกไม้ลอยแม่น้ำคงคา",
    "ประกันการเดินทาง"
  ]

  const notIncluded = [
    "ทิปไกด์และคนขับรถ",
    "ค่าใช้จ่ายส่วนตัว",
    "ห้องพักเดี่ยว (เพิ่มเงิน)",
    "ค่าวีซ่า (ถ้ามี)"
  ]

  return (
    <div className="min-h-screen w-full">
      {/* Header */}
      <section className="py-12 bg-gradient-to-r from-amber-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <Link href="/programs" className="inline-flex items-center gap-2 text-white hover:text-amber-100 mb-6 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>กลับหน้าโปรแกรม</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">พุทธคยา ~ พาราณสี</h1>
          <p className="text-xl text-amber-100 mb-2">2 สังเวชนียสถาน | 5 วัน 4 คืน</p>
          <p className="text-lg text-amber-50">ตามรอยบาทพระศาสดา เยือนดินแดนแห่งศรัทธา</p>
        </div>
      </section>

      {/* Flight Info */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-amber-900 text-center mb-8">ข้อมูลเที่ยวบิน</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-2xl shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <Plane className="w-8 h-8 text-amber-600" />
                <span className="text-xl font-bold text-amber-900">ขาไป GT327</span>
              </div>
              <p className="text-lg text-gray-700">DMK 11.30 → GAY 12.45</p>
              <p className="text-sm text-gray-500 mt-2">ดอนเมือง → คยา</p>
            </div>
            <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-2xl shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <Plane className="w-8 h-8 text-orange-600 rotate-180" />
                <span className="text-xl font-bold text-orange-900">ขากลับ GT328</span>
              </div>
              <p className="text-lg text-gray-700">GAY 13.40 → DMK 17.55</p>
              <p className="text-sm text-gray-500 mt-2">คยา → ดอนเมือง</p>
            </div>
          </div>
          <p className="text-center text-sm text-gray-500 mt-4">
            * เวลาท้องถิ่นอินเดียช้ากว่าไทยประมาณ 1.30 ชั่วโมง
          </p>
        </div>
      </section>

      {/* Tour Dates */}
      <section className="py-16 bg-gradient-to-br from-yellow-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-yellow-900 text-center mb-12">
            กำหนดการเดินทาง
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "15-19 ธ.ค. 2568",
              "12-16 ม.ค. 2569",
              "11-15 ก.พ. 2569",
              "10-14 มี.ค. 2569",
            ].map((date, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg text-center border-2 border-yellow-200 hover:shadow-2xl transition-all hover:scale-105"
              >
                <Calendar className="w-12 h-12 text-yellow-600 mx-auto mb-3" />
                <p className="text-xl font-bold text-yellow-900">{date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Itinerary */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 text-center mb-6">
            รายละเอียดแต่ละวัน
          </h2>
          <p className="text-center text-gray-600 mb-16 text-lg">
            เส้นทางแสวงบุญ 2 สังเวชนียสถาน พุทธคยา - พาราณสี
          </p>
          <div className="space-y-6">
            {itinerary.map((day, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-amber-50 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-amber-100">
                <div className="bg-gradient-to-r from-amber-600 to-red-700 text-white p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold">{day.day}</h3>
                      <p className="text-xl md:text-2xl mt-1">{day.title}</p>
                    </div>
                  </div>
                  <p className="text-amber-100 mt-3 text-sm md:text-base flex items-center gap-2">
                    <MapPin className="w-4 h-4 shrink-0" />
                    {day.highlights}
                  </p>
                </div>
                <div className="p-6 md:p-8">
                  <ul className="space-y-3">
                    {day.activities.map((activity, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                        <span className="text-gray-700">{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 text-center mb-16">
            รายละเอียดราคา
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border-2 border-green-200">
              <h3 className="text-2xl md:text-3xl font-bold text-green-800 mb-8 flex items-center gap-3">
                <CheckCircle className="w-8 h-8 md:w-10 md:h-10" />
                ราคาทัวร์รวม
              </h3>
              <ul className="space-y-4">
                {included.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border-2 border-orange-200">
              <h3 className="text-2xl md:text-3xl font-bold text-orange-800 mb-8 flex items-center gap-3">
                <Clock className="w-8 h-8 md:w-10 md:h-10" />
                ไม่รวมในราคา
              </h3>
              <ul className="space-y-4">
                {notIncluded.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-orange-200 flex items-center justify-center shrink-0 mt-0.5 text-orange-700 text-sm">•</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 p-4 bg-amber-50 rounded-xl border border-amber-200">
                <div className="flex items-center gap-3 mb-2">
                  <Hotel className="w-6 h-6 text-amber-600" />
                  <span className="font-semibold text-amber-900">ที่พัก</span>
                </div>
                <p className="text-sm text-gray-600">
                  โรงแรมระดับมาตรฐานอินเดีย พักที่เมืองพุทธคยาและพาราณสี 
                  (โรงแรมที่ระบุอาจมีการเปลี่ยนแปลงเป็นโรงแรมระดับเทียบเท่า)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Terms & Conditions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 text-center mb-6">
            เงื่อนไขการเดินทาง
          </h2>
          <p className="text-center text-gray-600 mb-16 text-lg">
            กรุณาอ่านรายละเอียดเงื่อนไขก่อนการจองทัวร์
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { src: "/assets/price/condition1.jpg", alt: "เงื่อนไขการจอง 1" },
              { src: "/assets/price/condition2.jpg", alt: "เงื่อนไขการจอง 2" },
              { src: "/assets/price/conditionFoodandHotel.jpg", alt: "เงื่อนไขอาหารและที่พัก" },
              { src: "/assets/price/des.jpg", alt: "รายละเอียดเพิ่มเติม" },
              { src: "/assets/price/doc.jpg", alt: "เอกสารที่ต้องเตรียม" }
            ].map((item, index) => (
              <div key={index} className={`relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 ${index === 4 ? 'md:col-span-2 md:max-w-2xl md:mx-auto' : ''}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={800}
                  height={600}
                  className="w-full h-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-amber-600 to-red-700 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            พร้อมออกเดินทางแสวงบุญแล้วหรือยัง?
          </h2>
          <p className="text-xl mb-10">
            ตามรอยบาทพระศาสดา เยือนดินแดนแห่งศรัทธา
          </p>
          <Link href="/about">
            <button className="bg-gradient-to-r from-amber-500 to-yellow-600 text-white px-12 py-5 rounded-full text-xl font-semibold hover:from-amber-600 hover:to-yellow-700 transition-all duration-300 shadow-2xl hover:scale-105">
              สอบถาม & จองทัวร์
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
