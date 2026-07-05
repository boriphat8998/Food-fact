# Food Facts Search — ค้นหาส่วนผสมอาหาร (Next.js + OpenFoodFacts)

แอปค้นหาสินค้าอาหารจากฐานข้อมูล [OpenFoodFacts](https://world.openfoodfacts.org)
พิมพ์ชื่ออาหาร (ภาษาอังกฤษ) แล้วดูการ์ดสินค้า: รูป ชื่อ ยี่ห้อ ส่วนผสม และแถบสี Nutri-Score

## วิธีรัน

```
npm install
npm run dev
```

เปิด http://localhost:3000 แล้วลองค้นคำว่า `chocolate`, `noodle`, `milk`

## 🎯 จุดที่อยากให้สังเกต

| เรื่อง | อยู่ที่ไหน | ทำไมออกแบบแบบนี้ |
|---|---|---|
| ตัวเดาคำ (autocomplete) | `data/food-words.js` + การกรองใน `app/page.jsx` | กรองจาก **คลังคำในเครื่อง** ไม่เรียก API ระหว่างพิมพ์ → เร็วทันที ไม่กิน rate limit และผลเหมือนกันทุกเครื่อง |
| ยิง API เมื่อไหร่ | `runSearch()` ใน `app/page.jsx` | เฉพาะตอนกด Enter / ปุ่มค้นหา / คลิกคำแนะนำ — **หนึ่งการค้น = หนึ่ง request** |
| ชั้นข้อมูล | `lib/food-api.js` | รวมการเรียก API ไว้ที่เดียว หน้า UI ไม่ต้องรู้รายละเอียด endpoint |
| normalize ข้อมูล | `normalizeProduct()` ใน `lib/food-api.js` | ข้อมูลใน OpenFoodFacts **ไม่ครบเป็นเรื่องปกติ** (บางชิ้นไม่มีรูป/ชื่อ/ส่วนผสม) จึงเติมค่า default ทันทีหลัง fetch → การ์ดไม่พังไม่ว่าเจอสินค้าแบบไหน |
| แผนสำรอง | `public/mock-results.json` | ถ้าเรียก API ไม่สำเร็จ (เน็ตล่ม / 503) จะสลับมาใช้ข้อมูลตัวอย่างอัตโนมัติ ห้องเรียนไปต่อได้ |
| แถบสี Nutri-Score | `GRADE_COLORS` ใน `app/page.jsx` | เกรด a–e → เขียวถึงแดง ถ้าไม่มีข้อมูลเป็นสีเทา |

## โครงไฟล์

```
app/
├── layout.jsx        ← หัวเรื่องร่วมทุกหน้า
├── globals.css
└── page.jsx          ← หน้าค้นหา (client component: กล่องค้นหา + ตัวเดาคำ + การ์ด)

lib/
└── food-api.js       ← ชั้นข้อมูล: เรียก OpenFoodFacts + normalize + fallback

data/
└── food-words.js     ← คลังคำสำหรับตัวเดาคำ (~150 คำ)

public/
└── mock-results.json ← ข้อมูลสำรองเมื่อ API ล่ม
```

## หมายเหตุสำหรับห้องเรียน

- OpenFoodFacts มี rate limit แบบรวมทั้งระบบ (search ~10 req/s) — แอปนี้จึงออกแบบให้ยิง API น้อยที่สุด
- ถ้าเห็นข้อความ "กำลังแสดงข้อมูลตัวอย่างสำรอง" = ตอนนั้นต่อ API ไม่ได้ ลองใหม่อีกครั้งภายหลัง
- การค้นหาใช้คำภาษาอังกฤษได้ผลดีที่สุด เพราะใช้ฐานข้อมูล world
