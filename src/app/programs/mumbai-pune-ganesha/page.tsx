"use client";

import Image from "next/image"
import Link from "next/link"
import { Calendar, CheckCircle, Plane, Clock, ArrowLeft, MapPin } from 'lucide-react'

export default function MumbaiPuneGaneshaPage() {
  const itinerary = [
    {
      day: "Day 1",
      title: "กรุงเทพฯ → มุมไบ",
      highlights: "สนามบินสุวรรณภูมิ • เที่ยวบิน TG317",
      activities: [
        "16.00 น. พบกัน ณ สนามบินสุวรรณภูมิ ชั้นผู้โดยสารขาออก",
        "เช็คอินและรับบัตรโดยสาร มีเจ้าหน้าที่คอยอำนวยความสะดวก",
        "18.55 น. เหินฟ้าสู่มหานครมุมไบ โดยสายการบิน THAI AIRWAYS เที่ยวบิน TG317",
        "บริการอาหารบนเครื่อง",
        "21.55 น. (เวลาท้องถิ่น) ถึงสนามบินนานาชาติ CHHATRAPATI SHIVAJI เมืองมุมไบ",
        "ผ่านพิธีการตรวจคนเข้าเมืองและตรวจสัมภาระ",
        "เดินทางเข้าสู่ที่พัก",
        "* เวลาอินเดียช้ากว่าประเทศไทย 1.30 ชม."
      ]
    },
    {
      day: "Day 2",
      title: "มุมไบ → ออรังคาบัด",
      highlights: "สิทธิวินายัค • พระแม่ลักษมีหน้าทอง • Gateway of India",
      activities: [
        "รับประทานอาหารเช้าที่โรงแรม",
        "ชม Gateway of India ประตูสู่อินเดีย สร้างเพื่อรับเสด็จพระเจ้าจอร์จที่ 5 ปี ค.ศ. 1911",
        "เห็นโรงแรม THE TAJ MAHAL PALACE HOTEL โรงแรมที่มีชื่อเสียงที่สุดในมุมไบ",
        "สักการะพระพิฆเณศวรศักดิ์สิทธิ์คู่เมืองมุมไบ ณ เทวาลัยสิทธิวินายัค (SIDDHIVINAYAK TEMPLE)",
        "องค์เทวรูปสูง 75 ซม. หน้าตักกว้าง 60 ซม. งวงหันขวา ให้พรสมปรารถนาทันใจ",
        "* ต้องกระซิบคำอธิษฐานกับมุสิกะ หนูเทวพาหนะ เพื่อนำคำอธิษฐานไปกราบทูล",
        "* วัดไม่อนุญาตให้นำกล้องถ่ายภาพหรืออุปกรณ์บันทึกภาพเข้าไป",
        "สักการะวัดพระแม่ลักษมีหน้าทอง (Shree Mahalakshmi Temple) สร้าง ค.ศ.1831",
        "ประดิษฐานพระแม่ลักษมี (ความร่ำรวย), พระแม่กาลี (ปกป้อง), พระแม่สุรัสวดี (ปัญญา)",
        "รับประทานอาหารกลางวันที่ร้านอาหาร",
        "เดินทางสู่สนามบินภายในประเทศ บินสู่เมืองออรังคาบัด",
        "เดินทางเข้าที่พัก"
      ]
    },
    {
      day: "Day 3",
      title: "ออรังคาบัด → ถ้ำอชันต้า",
      highlights: "ถ้ำอชันต้า • มรดกโลกทางพุทธศิลป์",
      activities: [
        "รับประทานอาหารเช้าที่โรงแรม",
        "เดินทางสู่ถ้ำอชันต้า (ใช้เวลาประมาณ 3 ชั่วโมง)",
        "ชมถ้ำอชันต้า (Ajanta Caves) ถ้ำมรดกโลกแห่งพุทธศาสนา",
        "สร้างเข้าไปในร่องเขาซาหะยาตรี จากลาวาภูเขาไฟ",
        "ขึ้นทะเบียนมรดกโลก ปี ค.ศ.1983",
        "ถูกทอดทิ้งกลางป่า รอดพ้นจากการทำลาย",
        "ค้นพบโดยบังเอิญจากนายทหารอังกฤษในศตวรรษที่ 19",
        "ชมงานแกะสลักเสาอันงดงาม พระพุทธรูปและเจดีย์ศิลา",
        "จิตรกรรมฝาผนังอายุกว่า 1,200 ปี เทคนิคสามมิติ ภาพสีเฟรสโก้",
        "ผสมผสานศิลปะมหายานและหินยาน มีเจดีย์ หอสวดมนต์ และพระวิหาร 30 ถ้ำ",
        "รับประทานอาหารกลางวันที่ร้านอาหาร",
        "ระหว่างทางกลับ อิสระช้อปปิ้งสินค้าพื้นเมือง",
        "ชม Mini Taj Mahal หรือ Bibi Ka Maqbara อนุสรณ์สถานราชวงศ์โมกุล",
        "ออกแบบคล้ายทัชมาฮาล สร้างโดยกษัตริย์ออรังกาเซบ",
        "กลับโรงแรม รับประทานอาหารเย็น"
      ]
    },
    {
      day: "Day 4",
      title: "ออรังคาบัด → ถ้ำเอลโลร่า → ปูเณ่",
      highlights: "ถ้ำเอลโลร่า • มรดกโลก 3 ศาสนา",
      activities: [
        "รับประทานอาหารเช้าที่โรงแรม เช็คเอาท์",
        "เดินทางสู่ถ้ำเอลโลร่า (30 กม.)",
        "ชมถ้ำเอลโลร่า (Ellora Caves) เทือกเขาศิลปะ 3 ศาสนา พุทธ ฮินดู เชน",
        "มรดกโลกโดยยูเนสโก ชมถ้ำ 3 เทือกเขา",
        "บริการนั่งรถของอุทยานฟรี ไปชมถ้ำเชน",
        "ประกอบด้วยถ้ำทั้งหมด 34 ถ้ำ ยาว 2 กม.",
        "พุทธศาสนา 12 ถ้ำ, ฮินดู 17 ถ้ำ, เชน 5 ถ้ำ",
        "งานศิลปกรรมเน้นประติมากรรมแกะสลัก",
        "รับประทานอาหารกลางวันบริเวณหน้าถ้ำ",
        "เดินทางต่อไปยังเมืองปูเณ่ (ใช้เวลา 4.30-5 ชั่วโมง)",
        "ระหว่างทางแวะพักอิริยาบถ",
        "เดินทางถึงปูเณ่ เข้าที่พัก"
      ]
    },
    {
      day: "Day 5",
      title: "ปูเณ่ → มุมไบ",
      highlights: "องค์ดั๊กดูเศรษฐ์ • ตุลซีบาค • ศรีวรทาวินายัก • ศรีบัลลาเลศวร",
      activities: [
        "รับประทานอาหารเช้าที่โรงแรม",
        "สักการะองค์พระพิฆเนศที่ร่ำรวยที่สุดในโลก องค์ดั๊กดูเศรษฐ์ (Dagdusheth)",
        "ทำพิธีเป็นการส่วนตัวเฉพาะกลุ่ม โดยพราหมณ์ประจำเทวาลัย",
        "ฐานประดิษฐานและเครื่องทรงเป็นทองคำและเพชรพลอย ประมาณค่ามูลค่าไม่ได้",
        "สร้างโดยพ่อค้าขนมหวาน ศรีมันตรา ดั๊กดูเศรษฐ์ฮาลไว ปี ค.ศ. 1883",
        "สักการะองค์ตุลซีบาค สร้าง ค.ศ. 1901 สูง 14 ฟุต (4.26 เมตร)",
        "ประดับด้วยเครื่องประดับเงินบริสุทธิ์ทั้งหมด",
        "รับประทานอาหารกลางวันแบบกล่องอาหารไทย",
        "* เนื่องจากร้านอาหารในปูเณ่ส่วนใหญ่เป็นมังสวิรัติ",
        "สักการะเทวสถานศรีวรทาวินายัก (SHREE VARADA VINAYAK TEMPLE)",
        "งวงหันซ้าย อนุญาตให้เข้าสักการะภายในวิหาร",
        "ช้างจำนวน 4 เชือก ประดิษฐานทั้ง 4 ด้าน",
        "คำบูชา: โอม วะระทา วินายะกายะ นะมะหะ",
        "เดินทางต่อไปมุมไบ แวะเมืองปาลี (Pali)",
        "สักการะเทวสถานศรีบัลลาเลศวร (SHREE BALLALESHWAR TEMPLE)",
        "งวงหันซ้าย พระเนตรและพระนลาฏประดับเพชร",
        "คำบูชา: โอม บัลาเลชวะรายา นะมะหะ",
        "รับประทานอาหารเย็นที่ภัตตาคาร",
        "เดินทางเข้าสนามบินมุมไบ เช็คอินสายการบินไทย"
      ]
    },
    {
      day: "Day 6",
      title: "มุมไบ → กรุงเทพฯ",
      highlights: "เที่ยวบิน TG318 • สนามบินสุวรรณภูมิ",
      activities: [
        "ผ่านพิธีตรวจคนออกเมือง",
        "ร้านค้า ร้านแบรนด์เนมให้เลือกสรรสินค้า คอลเลคชั่นใหม่เฉพาะเอเชียใต้",
        "23.35 น. ออกเดินทางโดยเที่ยวบิน TG318",
        "บริการอาหารบนเครื่อง",
        "05.35 น. เดินทางกลับถึงกรุงเทพมหานครโดยสวัสดิภาพ"
      ]
    }
  ]

  const included = [
    "ตั๋วเครื่องบินไป-กลับ การบินไทย (TG317/TG318)",
    "โรงแรมมาตรฐานอินเดีย พักห้องละ 2 ท่าน",
    "รถโค้ชปรับอากาศตลอดการเดินทาง",
    "อาหารครบ 12 มื้อ",
    "ค่าเข้าชมสถานที่ท่องเที่ยวตามรายการ",
    "หัวหน้าทัวร์ผู้ชำนาญการ",
    "ไกด์ท้องถิ่นผู้ชำนาญการ",
    "พิธีพิเศษกับพราหมณ์ที่องค์ดั๊กดูเศรษฐ์",
    "ประกันการเดินทาง"
  ]

  const notIncluded = [
    "ทิปไกด์และคนขับรถ",
    "ค่าใช้จ่ายส่วนตัว",
    "ห้องพักเดี่ยว (เพิ่มเงิน)",
    "ค่าวีซ่า (ถ้ามี)",
    "ค่าธรรมเนียมน้ำมันและภาษีสนามบิน (ถ้ามีการเปลี่ยนแปลง)"
  ]

  return (
    <div className="min-h-screen w-full">
      {/* Header */}
      <section className="py-12 bg-gradient-to-r from-amber-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <Link href="/programs" className="inline-flex items-center gap-2 text-white hover:text-purple-100 mb-6 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>กลับหน้าโปรแกรม</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">มุมไบ ปูเณ่ พระพิฆเนศ</h1>
          <p className="text-xl text-purple-100 mb-2">ออรังคาบัด อชันต้า เอลโลร่า | 6 วัน 5 คืน</p>
          <p className="text-lg text-purple-50">มหานครยิ่งใหญ่แห่งเอเชียใต้ ถ้ำมรดกโลก</p>
        </div>
      </section>

      {/* Flight Info */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-purple-900 text-center mb-8">ข้อมูลเที่ยวบิน</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <Plane className="w-8 h-8 text-purple-600" />
                <span className="text-xl font-bold text-purple-900">ขาไป TG317</span>
              </div>
              <p className="text-lg text-gray-700">BKK 18.55 → BOM 21.55</p>
              <p className="text-sm text-gray-500 mt-2">สุวรรณภูมิ → มุมไบ</p>
            </div>
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-2xl shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <Plane className="w-8 h-8 text-pink-600 rotate-180" />
                <span className="text-xl font-bold text-pink-900">ขากลับ TG318</span>
              </div>
              <p className="text-lg text-gray-700">BOM 23.35 → BKK 05.35+1</p>
              <p className="text-sm text-gray-500 mt-2">มุมไบ → สุวรรณภูมิ</p>
            </div>
          </div>
          <p className="text-center text-sm text-gray-500 mt-4">
            * เวลาท้องถิ่นอินเดียช้ากว่าไทยประมาณ 1.30 ชั่วโมง
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-purple-900 text-center mb-12">
            ไฮไลท์การเดินทาง
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="text-4xl mb-4">🙏</div>
              <h3 className="text-lg font-bold text-purple-900 mb-2">สิทธิวินายัค</h3>
              <p className="text-sm text-gray-600">พระพิฆเณศวรศักดิ์สิทธิ์คู่เมืองมุมไบ</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-lg font-bold text-pink-900 mb-2">ดั๊กดูเศรษฐ์</h3>
              <p className="text-sm text-gray-600">พระคเณศวรที่ร่ำรวยที่สุดในโลก</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="text-4xl mb-4">🏛️</div>
              <h3 className="text-lg font-bold text-purple-900 mb-2">ถ้ำเอลโลร่า</h3>
              <p className="text-sm text-gray-600">มรดกโลก 3 ศาสนา พุทธ ฮินดู เชน</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-lg font-bold text-pink-900 mb-2">ถ้ำอชันต้า</h3>
              <p className="text-sm text-gray-600">มรดกโลกทางพุทธศิลป์</p>
            </div>
          </div>
        </div>
      </section>

      {/* Itinerary */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-purple-900 text-center mb-6">
            รายละเอียดแต่ละวัน
          </h2>
          <p className="text-center text-gray-600 mb-16 text-lg">
            มุมไบ ปูเณ่ พระพิฆเนศ - ออรังคาบัด อชันต้า เอลโลร่า
          </p>
          <div className="space-y-6">
            {itinerary.map((day, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-purple-50 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-purple-100">
                <div className="bg-gradient-to-r from-amber-600 to-red-700 text-white p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold">{day.day}</h3>
                      <p className="text-xl md:text-2xl mt-1">{day.title}</p>
                    </div>
                  </div>
                  <p className="text-purple-100 mt-3 text-sm md:text-base flex items-center gap-2">
                    <MapPin className="w-4 h-4 shrink-0" />
                    {day.highlights}
                  </p>
                </div>
                <div className="p-6 md:p-8">
                  <ul className="space-y-3">
                    {day.activities.map((activity, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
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
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-purple-900 text-center mb-16">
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
            </div>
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
            สักการะพระพิฆเนศ ชมถ้ำมรดกโลก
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
