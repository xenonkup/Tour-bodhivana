"use client";

import Image from "next/image"
import Link from "next/link"
import { Calendar, CheckCircle, Plane, Clock, ArrowLeft, MapPin } from 'lucide-react'

export default function IndiaNepal4SitesPage() {
  const itinerary = [
    {
      day: "Day 1",
      title: "สุวรรณภูมิ → พุทธคยา",
      highlights: "หมู่บ้านนางสุชาดา • แม่น้ำเนรัญชรา • วัดมหาโพธิ์",
      activities: [
        "09.00 น. พร้อมกันที่สนามบินสุวรรณภูมิ อาคารผู้โดยสารขาออก ประตู 2 เคาน์เตอร์ Row D ชั้น 4",
        "11.30 น. ออกเดินทางสู่เมืองพุทธคยา โดยเที่ยวบิน GT327",
        "12.45 น. เดินทางถึงสนามบินคยา (เวลาท้องถิ่นอินเดียช้ากว่าไทย 1.30 ชม.)",
        "เยี่ยมชมหมู่บ้านนางสุชาดา (Sujata Village) ผู้ถวายข้าวมธุปายาส",
        "ผ่านชมแม่น้ำเนรัญชรา (Niranjana River) แม่น้ำที่พระพุทธองค์อธิษฐานจิตเสี่ยงทาย",
        "18.00 น. รับประทานอาหารเย็น ณ ห้องอาหารไทย",
        "นมัสการวัดมหาโพธิ์ (Mahabodhi Temple) สถานที่ตรัสรู้",
        "สักการะพระมหาเจดีย์พุทธคยา และต้นศรีมหาโพธิ์ (ต้นที่ 4)",
        "สักการะ 7 สัตตมหาสถาน สถานที่เสวยวิมุตติสุข 7 สัปดาห์"
      ]
    },
    {
      day: "Day 2",
      title: "คยา → ราชคฤห์ → นาลันทา → ปัตตานะ",
      highlights: "เขาคิชกูฏ • ชีวกอัมพวัน • วัดเวฬุวัน • มหาวิทยาลัยนาลันทา • หลวงพ่อดำ",
      activities: [
        "รับประทานอาหารเช้าที่โรงแรม",
        "เดินทางสู่เมืองราชคฤห์ หรือเบญจคีรีนคร (เมืองที่มีเขา 5 ล้อมรอบ)",
        "ขึ้นยอดเขาคิชกูฏ สถานที่ประทับพรรษาแรกของพระพุทธเจ้า",
        "ชมถ้ำพระโมคคัลลานะ, จุดกลิ้งหินของพระเทวทัต, ถ้ำสุกรขาตา (ถ้ำพระสารีบุตร)",
        "สักการะพระคันธกุฎี กุฏีของพระพุทธเจ้า",
        "ผ่านชมชีวกอัมพวันวิหาร สวนมะม่วงของหมอชีวก โรงพยาบาลสงฆ์แห่งแรกของโลก",
        "ชมวัดเวฬุวันมหาวิหาร สถานที่กำเนิด วันมาฆบูชา วัดแห่งแรกของพระพุทธศาสนา",
        "รับประทานอาหารกลางวัน ณ โรงแรม",
        "สักการะหลวงพ่อดำแห่งนาลันทา พระพุทธรูปศักดิ์สิทธิ์",
        "ชมมหาวิทยาลัยนาลันทา สถานที่กำเนิดพระสารีบุตร มหาวิทยาลัยสงฆ์เก่าแก่ที่สุดในโลก",
        "เดินทางสู่เมืองปัตตานะ เข้าที่พัก"
      ]
    },
    {
      day: "Day 3",
      title: "ปัตตานะ → ไวสาลี → กุสินารา",
      highlights: "กุฎาคารศาลา • เกสรียาสถูป • ปรินิพพานสถูป • มกุฏพันธนเจดีย์",
      activities: [
        "รับประทานอาหารเช้าที่โรงแรม",
        "เดินทางสู่เมืองไวสาลี (อดีตแคว้นวัชชี)",
        "ชมกุฎาคารศาลา วัดป่ามหาวัน สถานที่พระพุทธองค์จำพรรษาที่ 5",
        "ชมเสาอโศกรูปสิงห์ที่สมบูรณ์ที่สุด",
        "สถานที่เกิดภิกษุณีรูปแรกของโลก (พระนางปชาบดีโคตมีเถรี)",
        "รับประทานอาหารกลางวัน",
        "ผ่านชมเกสรียาสถูป สถูปที่พระพุทธองค์หันกลับมองเมืองไวสาลีครั้งสุดท้าย",
        "เดินทางสู่เมืองกุสินารา สถานที่เสด็จดับขันธปรินิพพาน",
        "ชมสาลวโนทยาน (ป่าไม้สาละ)",
        "สักการะปรินิพพานสถูป สถูปทรงบาตรคว่ำสูง 65 เมตร",
        "นมัสการพระพุทธรูปปางปรินิพพาน ณ วิหารปรินิพพาน ศิลปะสมัยคุปตะ",
        "ชมมกุฏพันธนเจดีย์ สถานที่ถวายพระเพลิงพระพุทธสรีระ",
        "เข้าที่พักเมืองกุสินารา"
      ]
    },
    {
      day: "Day 4",
      title: "กุสินารา → ลุมพินี เนปาล",
      highlights: "สวนลุมพินีวัน • วิหารมายาเทวี • สถานที่ประสูติ",
      activities: [
        "รับประทานอาหารเช้าที่โรงแรม",
        "เดินทางสู่ลุมพินี เมืองไกรวา ประเทศเนปาล",
        "สังเวชนียสถานแห่งเดียวที่ไม่อยู่ในอินเดีย",
        "* โปรดเตรียมหนังสือเดินทางสำหรับข้ามแดนอินเดีย-เนปาล",
        "รับประทานอาหารกลางวัน ณ วัดไทยนวราชรัตนาราม 960",
        "เยี่ยมชมสวนลุมพินีวัน สถานที่ประสูติของพระพุทธเจ้า",
        "ชมวิหารมายาเทวี มีรูปปั้นพระนางมายาเทวีขณะให้กำเนิดเจ้าชายสิทธัตถะ",
        "ชมรอยเท้าของเจ้าชายสิทธัตถะ",
        "ชมสระโบกขรณีและเสาอโศก",
        "เข้าที่พักในลุมพินี"
      ]
    },
    {
      day: "Day 5",
      title: "ลุมพินี → สาวัตถี อินเดีย",
      highlights: "ยมกปาฏิหาริย์สถูป • บ้านอนาถบิณฑิก • วัดเชตวันมหาวิหาร",
      activities: [
        "รับประทานอาหารเช้าที่โรงแรม",
        "เดินทางสู่เมืองสาวัตถี เมืองหลวงแห่งแคว้นโกศล",
        "* โปรดเตรียมหนังสือเดินทางสำหรับข้ามแดนเนปาล-อินเดีย",
        "สถานที่พระพุทธเจ้าจำพรรษานานที่สุด 24 พรรษา",
        "รับประทานอาหารกลางวัน ณ วัดสิราทรราชมนเทียร",
        "สักการะยมกปาฏิหาริย์สถูป สถานที่แสดงปาฏิหาริย์ที่ยิ่งใหญ่ที่สุด",
        "ชมบ้านของอนาถบิณฑิกเศรษฐี เศรษฐีใจบุญผู้สร้างวัดเชตวัน",
        "ชมบ้านบิดาขององคุลีมาล",
        "เที่ยวชมวัดเชตวันมหาวิหาร พระอารามหลวงที่พระพุทธองค์จำพรรษา 19 พรรษา",
        "ชมพระมูลคันธกุฎี, อานนท์โพธิ์, บริเวณที่พระเทวทัตถูกแผ่นดินสูบ",
        "เข้าที่พักเมืองสาวัตถี"
      ]
    },
    {
      day: "Day 6",
      title: "สาวัตถี → พาราณสี → สารนาถ",
      highlights: "สารนาถ • พิพิธภัณฑ์ • ธัมเมกขสถูป",
      activities: [
        "รับประทานอาหารเช้าที่โรงแรม",
        "เดินทางสู่เมืองพาราณสี เมืองเก่าแก่ริมแม่น้ำคงคา",
        "รับประทานอาหารกลางวัน ณ มูลนิธิไทย-พุทธชยันตี",
        "เดินทางสู่สารนาถ (ป่าอิสิปตนมฤคทายวัน)",
        "สถานที่แสดงปฐมเทศนา ธัมมจักกัปปวัตนสูตร แก่ปัญจวัคคีย์",
        "ชมพิพิธภัณฑ์สถานแห่งสารนาถ (ปิดวันศุกร์)",
        "ชมมุลคันธกุฎี, เสาอโศก",
        "สักการะธัมเมกขสถูป (สถูปอุทิศแด่พระอัญญาโกณฑัญญะ)",
        "ชมธัมมราชิกสถูป",
        "เข้าที่พักเมืองพาราณสี"
      ]
    },
    {
      day: "Day 7",
      title: "พาราณสี → คยา",
      highlights: "แม่น้ำคงคา • ล่องเรือชมพิธีกรรม",
      activities: [
        "เช้ามืด ล่องเรือชมวิถีชีวิตและพิธีกรรมอันศักดิ์สิทธิ์ในแม่น้ำคงคา",
        "กลับโรงแรมรับประทานอาหารเช้า",
        "เดินทางสู่เมืองพุทธคยา",
        "รับประทานอาหารกลางวัน ณ วัดไทยสระสาราม",
        "อิสระตามอัธยาศัย",
        "เข้าที่พักในเมืองคยา"
      ]
    },
    {
      day: "Day 8",
      title: "พุทธคยา → กรุงเทพฯ",
      highlights: "วัดมหาโพธิ์ • ถวายดอกไม้ ฉัตร ผ้าห่มองค์พระ",
      activities: [
        "รับประทานอาหารเช้าที่โรงแรม",
        "นำท่านสู่วัดมหาโพธิ์ ปฏิบัติธรรมใต้ต้นศรีมหาโพธิ์",
        "ร่วมถวายดอกไม้นานาพันธุ์",
        "ร่วมถวายฉัตร บายศรี และผ้าห่มองค์พระพุทธเมตตา",
        "เดินทางเข้าสู่สนามบินคยา",
        "13.40 น. ออกเดินทางกลับกรุงเทพฯ โดยเที่ยวบิน GT328",
        "17.55 น. ถึงสนามบินดอนเมือง โดยสวัสดิภาพ"
      ]
    }
  ]

  const included = [
    "ตั๋วเครื่องบินไป-กลับ การบินไทย (GT327/GT328)",
    "โรงแรมมาตรฐานอินเดีย พักห้องละ 2 ท่าน",
    "รถโค้ชปรับอากาศตลอดการเดินทาง",
    "อาหารครบ 12 มื้อ",
    "น้ำหนักกระเป๋า 23 กิโลกรัม",
    "ค่าเข้าชมสถานที่ท่องเที่ยวตามรายการ",
    "หัวหน้าทัวร์ผู้ชำนาญการ",
    "ไกด์ท้องถิ่นผู้ชำนาญการ",
    "ถวายดอกไม้ ฉัตร บายศรี ผ้าห่มองค์พระ",
    "ประกันการเดินทาง"
  ]

  const notIncluded = [
    "ค่าธรรมเนียมวีซ่าอินเดียและเนปาล 1,800 บาท/ท่าน",
    "พักเดี่ยวจ่ายเพิ่ม 7,000 บาท/ท่าน",
    "ชาวต่างชาติชำระเพิ่ม 40 USD",
    "ทิปไกด์และคนขับรถ",
    "ค่าใช้จ่ายส่วนตัว"
  ]

  return (
    <div className="min-h-screen w-full">
      {/* Header */}
      <section className="py-12 bg-gradient-to-r from-red-700 to-amber-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <Link href="/programs" className="inline-flex items-center gap-2 text-white hover:text-blue-100 mb-6 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>กลับหน้าโปรแกรม</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">อินเดีย - เนปาล</h1>
          <p className="text-xl text-blue-100 mb-2">ครบ 4 สังเวชนียสถาน | 8 วัน 7 คืน</p>
          <p className="text-lg text-blue-50">ดินแดนพุทธภูมิ ตามรอยบาทพระศาสดา</p>
        </div>
      </section>

      {/* Flight Info */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">ข้อมูลเที่ยวบิน</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <Plane className="w-8 h-8 text-blue-600" />
                <span className="text-xl font-bold text-blue-900">ขาไป GT327</span>
              </div>
              <p className="text-lg text-gray-700">DMK 11.30 → GAY 12.45</p>
              <p className="text-sm text-gray-500 mt-2">ดอนเมือง → คยา</p>
            </div>
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-2xl shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <Plane className="w-8 h-8 text-indigo-600 rotate-180" />
                <span className="text-xl font-bold text-indigo-900">ขากลับ GT328</span>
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

      {/* 4 Sites Highlight */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 text-center mb-12">
            4 สังเวชนียสถาน
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="text-5xl mb-4">🙏</div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">พุทธคยา</h3>
              <p className="text-sm text-gray-600">สถานที่ตรัสรู้</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="text-5xl mb-4">👶</div>
              <h3 className="text-xl font-bold text-indigo-900 mb-2">ลุมพินี</h3>
              <p className="text-sm text-gray-600">สถานที่ประสูติ</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="text-5xl mb-4">📿</div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">สารนาถ</h3>
              <p className="text-sm text-gray-600">สถานที่แสดงปฐมเทศนา</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="text-5xl mb-4">🕊️</div>
              <h3 className="text-xl font-bold text-indigo-900 mb-2">กุสินารา</h3>
              <p className="text-sm text-gray-600">สถานที่ปรินิพพาน</p>
            </div>
          </div>
        </div>
      </section>

      {/* Itinerary */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 text-center mb-6">
            รายละเอียดแต่ละวัน
          </h2>
          <p className="text-center text-gray-600 mb-16 text-lg">
            ดินแดนพุทธภูมิ อินเดีย - เนปาล ครบ 4 สังเวชนียสถาน
          </p>
          <div className="space-y-6">
            {itinerary.map((day, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-blue-100">
                <div className="bg-gradient-to-r from-red-700 to-amber-600 text-white p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold">{day.day}</h3>
                      <p className="text-xl md:text-2xl mt-1">{day.title}</p>
                    </div>
                  </div>
                  <p className="text-blue-100 mt-3 text-sm md:text-base flex items-center gap-2">
                    <MapPin className="w-4 h-4 shrink-0" />
                    {day.highlights}
                  </p>
                </div>
                <div className="p-6 md:p-8">
                  <ul className="space-y-3">
                    {day.activities.map((activity, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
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
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 text-center mb-16">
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
      <section className="py-24 bg-gradient-to-r from-red-700 to-amber-600 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            พร้อมออกเดินทางแสวงบุญแล้วหรือยัง?
          </h2>
          <p className="text-xl mb-10">
            ตามรอยบาทพระศาสดา ครบ 4 สังเวชนียสถาน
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
