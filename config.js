/* ตั้งค่าที่แก้ไขได้ง่าย */
window.CONFIG = {
  // ข้อความในหน้า "วาระที่ 4" (ใส่ไอดีไลน์/เบอร์ได้ เช่น "LINE: @kao.xxx") — เว้นว่างไว้ถ้าไม่ต้องการแสดง
  lineText: "ไลน์ส่วนตัวครูเก้า",

  // ภาพพื้นหลังหน้าแรก (เลื่อนเปลี่ยนจาง ๆ) — ใส่ไฟล์ไว้ในโฟลเดอร์ assets/photos/
  // ไฟล์ไหนไม่มีจะถูกข้ามให้อัตโนมัติ เพิ่ม/ลดชื่อไฟล์ได้ตามต้องการ
  bgPhotos: [
    "assets/photos/bg-1.jpg",
    "assets/photos/bg-2.jpg",
    "assets/photos/bg-3.jpg",
    "assets/photos/bg-4.jpg",
    "assets/photos/bg-5.jpg",
    "assets/photos/bg-6.jpg",
    "assets/photos/activity-1.jpg",
    "assets/photos/activity-2.jpg",
    "assets/photos/activity-3.jpg"
  ],

  bgIntervalMs: 6000   // เวลาเปลี่ยนภาพพื้นหลัง (มิลลิวินาที)
};
