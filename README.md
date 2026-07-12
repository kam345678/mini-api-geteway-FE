# Mini API Gateway & Request Inspector — Frontend (React + Vite + TypeScript)

Single Page Dashboard แบบ Dark Mode แสดงผล Log จาก Backend แบบ Real-time ผ่าน Socket.io

## แนวคิดการออกแบบ

โปรเจกต์นี้คือ "ด่านคัดกรอง API" (checkpoint) จึงออกแบบให้มี **Gate Strip** เป็นองค์ประกอบหลักที่จำได้ง่ายที่สุด: แถบด้านบนแสดง request ล่าสุดเป็น token วิ่งผ่าน "Gate" — ถ้าผ่านด่านจะมีวงแหวนสีเขียว ✓ ถ้าถูกสกัดจะมีวงแหวนสีแดง ✕ พร้อม animation "stamp" (ปั๊มตรา) ทำให้เห็นภาพรวมการโจมตีแบบ real-time ได้ในพริบตา โดยไม่ต้องอ่านตัวเลขในตาราง

Palette: กราไฟต์เข้มโทนน้ำเงิน (ไม่ใช่ดำสนิท) + เขียวมิ้นต์ (ผ่านด่าน) / ส้มแดง (ถูกบล็อก) ตัดกันชัดเจนแบบไฟสัญญาณจราจรที่ด่านตรวจจริง ส่วน Tag แต่ละประเภท (AUTH/PAYMENT/USER ฯลฯ) มีสีและไอคอนของตัวเอง

Typography: หัวเรื่องใช้ Space Grotesk (ตัวหนา มีคาแรกเตอร์), เนื้อหาทั่วไปใช้ Inter, ส่วนข้อมูล/path/JSON ใช้ IBM Plex Mono (ให้ความรู้สึกเหมือน terminal/network log)

## ติดตั้งและรัน

```bash
# 1. ติดตั้ง dependencies
npm install

# 2. คัดลอกไฟล์ env แล้วปรับ URL ให้ตรงกับ Backend
cp .env.example .env

# 3. รัน dev server
npm run dev
```

เปิดเบราว์เซอร์ที่ `http://localhost:5173`

> ⚠️ ต้องรัน Backend (NestJS) ไว้ก่อน (ดูใน README ของ backend) ไม่งั้นหน้าเว็บจะขึ้นหน้า "เชื่อมต่อ Backend ไม่สำเร็จ"

## Build สำหรับ Production

```bash
npm run build   # output อยู่ที่ dist/
npm run preview # ดูตัวอย่าง production build
```

## โครงสร้างไฟล์

```
src/
├── main.tsx / App.tsx           # entry + ประกอบหน้า dashboard
├── index.css                    # Tailwind + global styles
├── types/log.ts                 # Type ตรงกับ Log schema ฝั่ง backend
├── lib/
│   ├── api.ts                   # เรียก GET /logs, GET /logs/stats
│   ├── socket.ts                # Socket.io client (singleton)
│   └── tagMeta.tsx               # ผูก Tag -> ไอคอน/สี ใช้ร่วมกันทุกจุด
├── hooks/useLiveLogs.ts         # โหลดข้อมูลเริ่มต้น + subscribe real-time + คำนวณ stats
└── components/
    ├── Header.tsx                # แถบหัว + สถานะ connect/disconnect
    ├── GateStrip.tsx             # องค์ประกอบหลัก: request ผ่าน/ถูกบล็อกที่ด่าน
    ├── StatsRow.tsx               # การ์ดสรุป Total/Allowed/Blocked/Tags
    ├── TagBarChart.tsx           # กราฟแท่งแยกตาม Tag (Recharts)
    ├── StatusDonut.tsx           # โดนัทชาร์ต Allowed vs Blocked (Recharts)
    └── LogTable.tsx              # ตาราง log real-time (คลิกแถวเพื่อดู masked body)
```

## หมายเหตุ
- จำนวน log ใน state ฝั่ง frontend ถูกจำกัดไว้ที่ 100 รายการล่าสุด กันหน้าเว็บหน่วงเมื่อมี traffic เข้ามาต่อเนื่อง
- Reduced motion: ถ้าเครื่องผู้ใช้ตั้งค่า "ลดการเคลื่อนไหว" ไว้ animation ทั้งหมดจะถูกปิดอัตโนมัติ
