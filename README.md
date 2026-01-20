# 🚗 CarSale - ระบบซื้อขายรถยนต์ออนไลน์

เว็บแอปพลิเคชันสำหรับซื้อขายรถยนต์มือสอง พร้อมระบบจัดการผู้ใช้และการลงประกาศรถ

## ✨ ฟีเจอร์หลัก

### 🎨 หน้าแรก (Homepage)
- Animation รถยนต์ที่สวยงาม
- โปรโมชั่นลดราคาพิเศษ
- แสดงรถยนต์แนะนำ
- Responsive design

### 🔐 ระบบสมาชิก
- ลงทะเบียนสมาชิกใหม่
- เข้าสู่ระบบ (Login)
- Social login (Google, Facebook)
- จดจำการเข้าสู่ระบบ
- Session management

### 📊 แผงควบคุม (Dashboard)
- แสดงสถิติการใช้งาน
- จัดการรถที่ลงประกาศ
- ดูข้อความจากผู้ซื้อ
- จัดการโปรไฟล์ผู้ใช้

### 🚙 จัดการรถยนต์
- เพิ่มรถยนต์ใหม่
- อัปโหลดรูปภาพหลายไฟล์
- กรอกรายละเอียดครบถ้วน
- จัดการสถานะรถ (กำลังขาย/ขายแล้ว/รอดำเนินการ)

## 🛠️ เทคโนโลยีที่ใช้

- **HTML5** - โครงสร้างหน้าเว็บ
- **CSS3** - สไตล์และ animation
- **JavaScript (ES6+)** - ฟังก์ชันการทำงาน
- **Font Awesome** - ไอคอน
- **Google Fonts (Kanit)** - ฟอนต์ภาษาไทย
- **LocalStorage** - จัดเก็บข้อมูล

## 📁 โครงสร้างไฟล์

```
CarSale/
├── index.html          # หน้าแรก
├── login.html          # หน้าเข้าสู่ระบบ
├── register.html       # หน้าสมัครสมาชิก
├── dashboard.html      # แผงควบคุม
├── add-car.html        # ฟอร์มเพิ่มรถ
├── style.css          # สไตล์ทั้งหมด
├── app.js             # Application Controller
├── script.js          # สคริปต์เดิม (เก็บไว้เผื่ออ้างอิง)
└── README.md          # ไฟล์นี้
```

## 🚀 การติดตั้งและรัน

### วิธีที่ 1: รันในเครื่อง (Local)
1. Clone หรือดาวน์โหลดโปรเจค
2. เปิด `index.html` ใน browser

### วิธีที่ 2: ใช้ Local Server
```bash
# ใช้ Python
python -m http.server 8000

# หรือใช้ Node.js
npx serve .

# หรือใช้ Live Server ใน VS Code
```

### วิธีที่ 3: Deploy บน Vercel
1. Push โค้ดขึ้น GitHub
2. Import repository ใน Vercel
3. Deploy อัตโนมัติ

## 🎯 ฟังก์ชันการทำงาน

### ระบบสมาชิก
- ✅ สมัครสมาชิกพร้อม validation
- ✅ Login ด้วย username/email
- ✅ Session management
- ✅ Auto-redirect ตามสถานะ

### จัดการรถ
- ✅ เพิ่มรถพร้อมรูปภาพ
- ✅ แสดงรถใน dashboard
- ✅ จัดการสถานะรถ
- ✅ ค้นหาและกรองรถ

### UI/UX
- ✅ Responsive design
- ✅ Smooth animations
- ✅ Loading states
- ✅ Error handling
- ✅ Notification system

## 🔧 การปรับแต่ง

### เพิ่มรถยนต์ตัวอย่าง
เพิ่มข้อมูลรถใน `localStorage`:
```javascript
const sampleCars = [
    {
        id: "1",
        name: "Toyota Camry 2020",
        price: 840000,
        image: "https://images.unsplash.com/photo-1550355291-bbee04a92027",
        // ... ข้อมูลอื่นๆ
    }
];
localStorage.setItem('cars', JSON.stringify(sampleCars));
```

### ปรับแต่งสีธีม
แก้ไขใน `style.css`:
```css
:root {
    --primary-color: #e74c3c;
    --secondary-color: #f39c12;
    --gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

## 📱 Browser Support

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers

## 🤝 การมีส่วนร่วม

1. Fork โปรเจค
2. สร้าง feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit การเปลี่ยนแปลง (`git commit -m 'Add some AmazingFeature'`)
4. Push ไป branch (`git push origin feature/AmazingFeature`)
5. เปิด Pull Request

## 📝 License

โปรเจคนี้ใช้ MIT License - ดู [LICENSE](LICENSE) สำหรับรายละเอียด

## 🙏 ขอบคุณ

- Font Awesome สำหรับไอคอนสวยงาม
- Google Fonts สำหรับฟอนต์ภาษาไทย
- Unsplash สำหรับรูปภาพตัวอย่าง

---

**Developed with ❤️ for Thai car marketplace**
