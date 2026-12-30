import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  MapPin,
  Clock,
  Camera,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  ExternalLink,
  Globe,
  Flower2,
  Phone,
  ShieldCheck,
  Code2,
  Copy,
  Check,
  X,
  ArrowRight,
  SlidersHorizontal
} from 'lucide-react';

// ============================================================================
// BRAND DETAILS
// ============================================================================
const BRAND = {
  thName: 'หรีดเลอค่า',
  enName: 'Wreathlerka',
  logoUrl: './images/wreathelerka.png',
  phone: '081-375-7781',
  phoneHref: 'tel:0813757781',
  lineId: '@pqi6387d',
  lineUrl: 'https://lin.ee/WwTBeTi',
  facebookUrl: 'https://www.facebook.com/wreathlerka',
  messengerUrl: 'https://m.me/wreathlerka',
  hoursTh: 'เปิดรับออเดอร์และจัดส่งด่วน 24 ชม.',
  hoursEn: '24/7 Ordering & Express Delivery',
  locationTh: 'กรุงเทพมหานคร นนทบุรี สมุทรปราการ ปทุมธานี',
  locationEn: 'Bangkok, Nonthaburi, Samut Prakan, Pathum Thani',
  serviceAreas: [
    { id: 'bkk', th: 'กรุงเทพฯ', en: 'Bangkok' },
    { id: 'nonthaburi', th: 'นนทบุรี', en: 'Nonthaburi' },
    { id: 'samutprakan', th: 'สมุทรปราการ', en: 'Samut Prakan' },
    { id: 'pathumthani', th: 'ปทุมธานี', en: 'Pathum Thani' }
  ]
};

// ============================================================================
// TEMPLES DIRECTORY DATA (All 50 Bangkok Districts + Perimeter)
// ============================================================================
const TEMPLES_DATA = [
  { id: 'wat-that-thong', nameTh: 'วัดธาตุทอง', nameEn: 'Wat That Thong', districtTh: 'เขตวัฒนา', districtEn: 'Watthana', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–31' },
  { id: 'wat-thepsirin', nameTh: 'วัดเทพศิรินทราวาส', nameEn: 'Wat Thepsirin', districtTh: 'เขตป้อมปราบศัตรูพ่าย', districtEn: 'Pom Prap Sattru Phai', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–16' },
  { id: 'wat-phra-si', nameTh: 'วัดพระศรีมหาธาตุ', nameEn: 'Wat Phra Si Mahathat', districtTh: 'เขตบางเขน', districtEn: 'Bang Khen', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–17' },
  { id: 'wat-hua-lamphong', nameTh: 'วัดหัวลำโพง', nameEn: 'Wat Hua Lamphong', districtTh: 'เขตบางรัก', districtEn: 'Bang Rak', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–10' },
  { id: 'wat-somanat', nameTh: 'วัดโสมนัสราชวรวิหาร', nameEn: 'Wat Somanat', districtTh: 'เขตป้อมปราบศัตรูพ่าย', districtEn: 'Pom Prap Sattru Phai', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–10' },
  { id: 'wat-makut', nameTh: 'วัดมกุฏกษัตริยาราม', nameEn: 'Wat Makut Kasatriyaram', districtTh: 'เขตพระนคร', districtEn: 'Phra Nakhon', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–12' },
  { id: 'wat-samian-nari', nameTh: 'วัดเสมียนนารี', nameEn: 'Wat Samian Nari', districtTh: 'เขตจตุจักร', districtEn: 'Chatuchak', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–14' },
  { id: 'wat-lat-phrao', nameTh: 'วัดลาดพร้าว', nameEn: 'Wat Lat Phrao', districtTh: 'เขตลาดพร้าว', districtEn: 'Lat Phrao', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–10' },
  { id: 'wat-bang-na-nai', nameTh: 'วัดบางนาใน', nameEn: 'Wat Bang Na Nai', districtTh: 'เขตบางนา', districtEn: 'Bang Na', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-khlong-toei-nok', nameTh: 'วัดคลองเตยนอก', nameEn: 'Wat Khlong Toei Nok', districtTh: 'เขตคลองเตย', districtEn: 'Khlong Toei', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-khlong-toei-nai', nameTh: 'วัดคลองเตยใน', nameEn: 'Wat Khlong Toei Nai', districtTh: 'เขตคลองเตย', districtEn: 'Khlong Toei', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-saphan', nameTh: 'วัดสะพาน (แขวงพระโขนง)', nameEn: 'Wat Saphan', districtTh: 'เขตคลองเตย', districtEn: 'Khlong Toei', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-phasuk', nameTh: 'วัดผาสุกมณีจักร', nameEn: 'Wat Phasuk Maneechak', districtTh: 'อำเภอปากเกร็ด', districtEn: 'Pak Kret', provinceId: 'nonthaburi', provinceTh: 'นนทบุรี', provinceEn: 'Nonthaburi', deliveryTime: '2–3 ชม.', pavilions: 'ศาลา 1–12' },
  { id: 'wat-chonlaprathan', nameTh: 'วัดชลประทานรังสฤษดิ์', nameEn: 'Wat Chonlaprathan Rangsarit', districtTh: 'อำเภอปากเกร็ด', districtEn: 'Pak Kret', provinceId: 'nonthaburi', provinceTh: 'นนทบุรี', provinceEn: 'Nonthaburi', deliveryTime: '2–3 ชม.', pavilions: 'ศาลา 1–14' },
  { id: 'wat-bang-phli-yai', nameTh: 'วัดบางพลีใหญ่ใน', nameEn: 'Wat Bang Phli Yai Nai', districtTh: 'อำเภอบางพลี', districtEn: 'Bang Phli', provinceId: 'samutprakan', provinceTh: 'สมุทรปราการ', provinceEn: 'Samut Prakan', deliveryTime: '2.5–3 ชม.', pavilions: 'ศาลา 1–10' },
  { id: 'wat-nam-daeng', nameTh: 'วัดหนามแดง', nameEn: 'Wat Nam Daeng', districtTh: 'อำเภอบางพลี', districtEn: 'Bang Phli', provinceId: 'samutprakan', provinceTh: 'สมุทรปราการ', provinceEn: 'Samut Prakan', deliveryTime: '2.5–3 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-khian-khet', nameTh: 'วัดเขียนเขต', nameEn: 'Wat Khian Khet', districtTh: 'อำเภอธัญบุรี', districtEn: 'Thanyaburi', provinceId: 'pathumthani', provinceTh: 'ปทุมธานี', provinceEn: 'Pathum Thani', deliveryTime: '2.5–3 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-prem-prachakon', nameTh: 'วัดเปรมประชากร', nameEn: 'Wat Prem Prachakon', districtTh: 'อำเภอเมืองปทุมธานี', districtEn: 'Mueang Pathum Thani', provinceId: 'pathumthani', provinceTh: 'ปทุมธานี', provinceEn: 'Pathum Thani', deliveryTime: '2.5–3 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-sai-mai', nameTh: 'วัดสายไหม', nameEn: 'Wat Sai Mai', districtTh: 'เขตสายไหม', districtEn: 'Sai Mai', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-ko-suwanaram', nameTh: 'วัดเกาะสุวรรณาราม', nameEn: 'Wat Ko Suwanaram', districtTh: 'เขตสายไหม', districtEn: 'Sai Mai', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-don-mueang', nameTh: 'วัดดอนเมือง', nameEn: 'Wat Don Mueang', districtTh: 'เขตดอนเมือง', districtEn: 'Don Mueang', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–10' },
  { id: 'wat-lak-si', nameTh: 'วัดหลักสี่', nameEn: 'Wat Lak Si', districtTh: 'เขตหลักสี่', districtEn: 'Lak Si', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–10' },
  { id: 'wat-nuan-chan', nameTh: 'วัดนวลจันทร์', nameEn: 'Wat Nuan Chan', districtTh: 'เขตบึงกุ่ม', districtEn: 'Bueng Kum', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–10' },
  { id: 'wat-khlong-chan', nameTh: 'วัดบึงทองหลาง', nameEn: 'Wat Bueng Thonglang', districtTh: 'เขตบางกะปิ', districtEn: 'Bang Kapi', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–12' },
  { id: 'wat-rama-9', nameTh: 'วัดพระราม 9 กาญจนาภิเษก', nameEn: 'Wat Rama 9', districtTh: 'เขตห้วยขวาง', districtEn: 'Huai Khwang', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-ubonwanaram', nameTh: 'วัดมหาบุศย์', nameEn: 'Wat Mahabut', districtTh: 'เขตสวนหลวง', districtEn: 'Suan Luang', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–10' },
  { id: 'wat-bamphen-nuea', nameTh: 'วัดบำเพ็ญเหนือ', nameEn: 'Wat Bamphen Nuea', districtTh: 'เขตมีนบุรี', districtEn: 'Min Buri', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2.5–3 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-lat-krabang', nameTh: 'วัดลาดกระบัง', nameEn: 'Wat Lat Krabang', districtTh: 'เขตลาดกระบัง', districtEn: 'Lat Krabang', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2.5–3 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-phet-samut', nameTh: 'วัดยานนาวา', nameEn: 'Wat Yannawa', districtTh: 'เขตสาทร', districtEn: 'Sathon', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-sutthi', nameTh: 'วัดสุทธิวราราม', nameEn: 'Wat Sutthiwararam', districtTh: 'เขตสาทร', districtEn: 'Sathon', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-tri-thotsathep', nameTh: 'วัดตรีทศเทพวรวิหาร', nameEn: 'Wat Tri Thotsathep', districtTh: 'เขตพระนคร', districtEn: 'Phra Nakhon', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–14' },
  { id: 'wat-pathum-wanaram', nameTh: 'วัดปทุมวนาราม', nameEn: 'Wat Pathum Wanaram', districtTh: 'เขตปทุมวัน', districtEn: 'Pathum Wan', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-duang-khae', nameTh: 'วัดดวงแข', nameEn: 'Wat Duang Khae', districtTh: 'เขตปทุมวัน', districtEn: 'Pathum Wan', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-disanukaram', nameTh: 'วัดดิศานุการาม', nameEn: 'Wat Disanukaram', districtTh: 'เขตป้อมปราบศัตรูพ่าย', districtEn: 'Pom Prap Sattru Phai', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-phayathai', nameTh: 'วัดอภัยทายาราม (วัดมะกอก)', nameEn: 'Wat Aphai Thayaram', districtTh: 'เขตราชเทวี', districtEn: 'Ratchathewi', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-phai-tan', nameTh: 'วัดไผ่ตัน', nameEn: 'Wat Phai Tan', districtTh: 'เขตพญาไท', districtEn: 'Phaya Thai', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-soithong', nameTh: 'วัดสร้อยทอง', nameEn: 'Wat Soi Thong', districtTh: 'เขตบางซื่อ', districtEn: 'Bang Sue', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–10' },
  { id: 'wat-bang-po', nameTh: 'วัดบางโพโอมาวาส', nameEn: 'Wat Bang Po Omawats', districtTh: 'เขตบางซื่อ', districtEn: 'Bang Sue', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-phasi', nameTh: 'วัดอ่างแก้ว', nameEn: 'Wat Ang Kaeo', districtTh: 'เขตภาษีเจริญ', districtEn: 'Phasi Charoen', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-paknam', nameTh: 'วัดปากน้ำภาษีเจริญ', nameEn: 'Wat Paknam Phasi Charoen', districtTh: 'เขตภาษีเจริญ', districtEn: 'Phasi Charoen', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–10' },
  { id: 'wat-muang', nameTh: 'วัดม่วง', nameEn: 'Wat Muang', districtTh: 'เขตบางแค', districtEn: 'Bang Khae', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–12' },
  { id: 'wat-bunyapradit', nameTh: 'วัดบุณยประดิษฐ์', nameEn: 'Wat Bunyapradit', districtTh: 'เขตบางแค', districtEn: 'Bang Khae', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-kalayanamit', nameTh: 'วัดกัลยาณมิตร', nameEn: 'Wat Kalayanamit', districtTh: 'เขตธนบุรี', districtEn: 'Thon Buri', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-chao-am', nameTh: 'วัดเจ้าอาม', nameEn: 'Wat Chao Am', districtTh: 'เขตบางกอกน้อย', districtEn: 'Bangkok Noi', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-phichai-yat', nameTh: 'วัดพิชยญาติการาม', nameEn: 'Wat Phichai Yat', districtTh: 'เขตคลองสาน', districtEn: 'Khlong San', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-ratcha-orot', nameTh: 'วัดราชโอรสาราม', nameEn: 'Wat Ratcha Orasaram', districtTh: 'เขตจอมทอง', districtEn: 'Chom Thong', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-thung-khru', nameTh: 'วัดทุ่งครุ', nameEn: 'Wat Thung Khru', districtTh: 'เขตทุ่งครุ', districtEn: 'Thung Khru', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-nong-khaem', nameTh: 'วัดอุดมรังสี', nameEn: 'Wat Udom Rangsi', districtTh: 'เขตหนองแขม', districtEn: 'Nong Khaem', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2.5–3 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-taling-chan', nameTh: 'วัดตลิ่งชัน', nameEn: 'Wat Taling Chan', districtTh: 'เขตตลิ่งชัน', districtEn: 'Taling Chan', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-saladaeng', nameTh: 'วัดศาลาแดง', nameEn: 'Wat Sala Daeng', districtTh: 'เขตทวีวัฒนา', districtEn: 'Thawi Watthana', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2.5–3 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-khlong-sam-wa', nameTh: 'วัดคู้บอน', nameEn: 'Wat Khu Bon', districtTh: 'เขตคลองสามวา', districtEn: 'Khlong Sam Wa', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2.5–3 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-khan-na-yao', nameTh: 'วัดราษฎร์ศรัทธาธรรม', nameEn: 'Wat Rat Sattha Tham', districtTh: 'เขตคันนายาว', districtEn: 'Khan Na Yao', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-din-daeng', nameTh: 'วัดพรหมวงศาราม (วัดหลวงพ่อเณร)', nameEn: 'Wat Phromwongsaram', districtTh: 'เขตดินแดง', districtEn: 'Din Daeng', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-dusit', nameTh: 'วัดเบญจมบพิตรดุสิตวนาราม', nameEn: 'Wat Benchamabophit', districtTh: 'เขตดุสิต', districtEn: 'Dusit', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-bangkok-yai', nameTh: 'วัดอรุณราชวราราม', nameEn: 'Wat Arun', districtTh: 'เขตบางกอกใหญ่', districtEn: 'Bangkok Yai', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-bang-khun-thian', nameTh: 'วัดท่าข้าม', nameEn: 'Wat Tha Kham', districtTh: 'เขตบางขุนเทียน', districtEn: 'Bang Khun Thian', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2.5–3 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-bang-kho-laem', nameTh: 'วัดราชสิงขร', nameEn: 'Wat Ratcha Singkhon', districtTh: 'เขตบางคอแหลม', districtEn: 'Bang Kho Laem', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-bang-bon', nameTh: 'วัดบางบอน', nameEn: 'Wat Bang Bon', districtTh: 'เขตบางบอน', districtEn: 'Bang Bon', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2.5–3 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-bang-phlat', nameTh: 'วัดอาวุธวิกสิตาราม', nameEn: 'Wat Awut Wikasitaram', districtTh: 'เขตบางพลัด', districtEn: 'Bang Phlat', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-prawet', nameTh: 'วัดกระทุ่มเสือปลา', nameEn: 'Wat Krathum Suea Pla', districtTh: 'เขตประเวศ', districtEn: 'Prawet', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2.5–3 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-phra-khanong', nameTh: 'วัดวชิรธรรมสาธิต (วัดทุ่ง)', nameEn: 'Wat Wachiratham Sathit', districtTh: 'เขตพระโขนง', districtEn: 'Phra Khanong', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–8' },
  { id: 'wat-rat-burana', nameTh: 'วัดราษฎร์บูรณะ', nameEn: 'Wat Rat Burana', districtTh: 'เขตราษฎร์บูรณะ', districtEn: 'Rat Burana', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-wang-thonglang', nameTh: 'วัดพระไกรสีห์ (วัดน้อย)', nameEn: 'Wat Phra Kraisi', districtTh: 'เขตวังทองหลาง', districtEn: 'Wang Thonglang', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2–2.5 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-saphan-sung', nameTh: 'วัดลาดบัวขาว', nameEn: 'Wat Lat Bua Khao', districtTh: 'เขตสะพานสูง', districtEn: 'Saphan Sung', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2.5–3 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-samphanthawong', nameTh: 'วัดไตรมิตรวิทยาราม', nameEn: 'Wat Traimit', districtTh: 'เขตสัมพันธวงศ์', districtEn: 'Samphanthawong', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '1.5–2 ชม.', pavilions: 'ศาลา 1–6' },
  { id: 'wat-nong-chok', nameTh: 'วัดหนองจอก', nameEn: 'Wat Nong Chok', districtTh: 'เขตหนองจอก', districtEn: 'Nong Chok', provinceId: 'bkk', provinceTh: 'กรุงเทพฯ', provinceEn: 'Bangkok', deliveryTime: '2.5–3 ชม.', pavilions: 'ศาลา 1–6' }
];

// ============================================================================
// CATALOG DATA (Auto-loaded from src/assets/wreaths/<FolderName>/)
// ============================================================================
const FOLDER_META = {
  white: { tone: 'pure-white', toneTh: 'ขาวล้วน', toneEn: 'Pure White', titleTh: 'บริสุทธิ์อำไพ', titleEn: 'Pure Solace' },
  'pure-white': { tone: 'pure-white', toneTh: 'ขาวล้วน', toneEn: 'Pure White', titleTh: 'บริสุทธิ์อำไพ', titleEn: 'Pure Solace' },
  green: { tone: 'white-green', toneTh: 'ขาว-เขียว', toneEn: 'White & Green', titleTh: 'ร่มรื่นอาลัย', titleEn: 'Calm Verdure' },
  'white-green': { tone: 'white-green', toneTh: 'ขาว-เขียว', toneEn: 'White & Green', titleTh: 'ร่มรื่นอาลัย', titleEn: 'Calm Verdure' },
  blue: { tone: 'white-blue', toneTh: 'ขาว-ฟ้า', toneEn: 'White & Blue', titleTh: 'นทีอาลัย', titleEn: 'Azure Serenity' },
  'white-blue': { tone: 'white-blue', toneTh: 'ขาว-ฟ้า', toneEn: 'White & Blue', titleTh: 'นทีอาลัย', titleEn: 'Azure Serenity' },
  yellow: { tone: 'white-yellow', toneTh: 'ขาว-เหลือง', toneEn: 'White & Yellow', titleTh: 'สุวรรณอำไพ', titleEn: 'Golden Grace' },
  'white-yellow': { tone: 'white-yellow', toneTh: 'ขาว-เหลือง', toneEn: 'White & Yellow', titleTh: 'สุวรรณอำไพ', titleEn: 'Golden Grace' },
  orange: { tone: 'orange', toneTh: 'ขาว-ส้ม / ส้ม', toneEn: 'Orange', titleTh: 'สุริยาอาลัย', titleEn: 'Warm Amber' },
  purple: { tone: 'purple-pink', toneTh: 'ม่วง-ชมพู', toneEn: 'Purple & Pink', titleTh: 'มาลัยเลอค่า', titleEn: 'Royal Garland' },
  'purple-pink': { tone: 'purple-pink', toneTh: 'ม่วง-ชมพู', toneEn: 'Purple & Pink', titleTh: 'มาลัยเลอค่า', titleEn: 'Royal Garland' },
  pink: { tone: 'pink', toneTh: 'ขาว-ชมพู / ชมพู', toneEn: 'Pink', titleTh: 'อรุณอาลัย', titleEn: 'Warm Dawn' },
  pastel: { tone: 'pastel', toneTh: 'พาสเทล', toneEn: 'Pastel', titleTh: 'พิมลอาลัย', titleEn: 'Soft Reverie' }
};

let wreathModules = {};
try {
  wreathModules = import.meta.glob('./assets/wreaths/**/*.{png,jpg,jpeg,webp}', {
    eager: true,
    import: 'default'
  });
} catch (e) {
  wreathModules = {};
}

const CATALOG_ITEMS = (() => {
  const items = Object.entries(wreathModules)
    .map(([path, imageUrl]) => {
      const parts = path.split('/');
      const fileName = parts[parts.length - 1];
      const folderName = (parts[parts.length - 2] || 'white').toLowerCase();
      const num = fileName.replace(/\.[^.]+$/, '');
      const meta = FOLDER_META[folderName] || {
        tone: folderName,
        toneTh: parts[parts.length - 2] || 'ทั่วไป',
        toneEn: parts[parts.length - 2] || 'Classic',
        titleTh: 'เลอค่าอาลัย',
        titleEn: 'Classic Grace'
      };

      return {
        id: `wl-${folderName}-${num}`,
        imageUrl,
        tone: meta.tone,
        toneTh: meta.toneTh,
        toneEn: meta.toneEn,
        code: `WL-${num.padStart(2, '0')}`,
        titleTh: `${meta.titleTh} ${num}`,
        titleEn: `${meta.titleEn} ${num}`,
        colors: { primary: '#FFFFFF', secondary: '#181818', accent: '#8AB09B', ring: '#2C3D34' },
        altTh: `พวงหรีดดอกไม้สด โทนสี${meta.toneTh} รหัส WL-${num} ร้านหรีดเลอค่า ส่งด่วนกรุงเทพฯ`,
        altEn: `Fresh flower funeral wreath in ${meta.toneEn} WL-${num} by Wreathlerka Bangkok`,
        isBestSeller: false
      };
    })
    .sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }));

  // Auto-mark top 10% (at least 1 item) per color tone as Best Seller
  const itemsByTone = {};
  items.forEach((item) => {
    if (!itemsByTone[item.tone]) itemsByTone[item.tone] = [];
    itemsByTone[item.tone].push(item);
  });

  Object.values(itemsByTone).forEach((group) => {
    const bestSellerCount = Math.max(1, Math.ceil(group.length * 0.1));
    for (let i = 0; i < bestSellerCount && i < group.length; i++) {
      group[i].isBestSeller = true;
    }
  });

  return items;
})();

// ============================================================================
// BANGKOK 50 DISTRICTS (SEO DIRECTORY LINKS)
// ============================================================================
const BKK_DISTRICTS = [
  'คลองเตย', 'คลองสาน', 'คลองสามวา', 'คันนายาว', 'จตุจักร', 'จอมทอง', 'ดอนเมือง', 'ดินแดง', 'ดุสิต', 'ตลิ่งชัน',
  'ทวีวัฒนา', 'ทุ่งครุ', 'ธนบุรี', 'บางกอกน้อย', 'บางกอกใหญ่', 'บางกะปิ', 'บางขุนเทียน', 'บางคอแหลม', 'บางแค', 'บางซื่อ',
  'บางนา', 'บางบอน', 'บางพลัด', 'บางรัก', 'บางเขน', 'บึงกุ่ม', 'ปทุมวัน', 'ประเวศ', 'ป้อมปราบศัตรูพ่าย', 'พญาไท',
  'พระนคร', 'พระโขนง', 'ภาษีเจริญ', 'มีนบุรี', 'ยานนาวา', 'ราชเทวี', 'ราษฎร์บูรณะ', 'ลาดกระบัง', 'ลาดพร้าว', 'วังทองหลาง',
  'วัฒนา', 'สวนหลวง', 'สะพานสูง', 'สัมพันธวงศ์', 'สาทร', 'สายไหม', 'หนองจอก', 'หนองแขม', 'หลักสี่', 'ห้วยขวาง'
];

// ============================================================================
// FAQ DATA
// ============================================================================
const FAQ_DATA = [
  {
    qTh: 'ใช้เวลาจัดส่งพวงหรีดด่วนกี่ชั่วโมง และรับออเดอร์ 24 ชม. หรือไม่?',
    qEn: 'How fast is express delivery, and do you accept orders 24/7?',
    aTh: 'หรีดเลอค่าเปิดรับออเดอร์ตลอด 24 ชั่วโมงผ่านทาง LINE สำหรับพื้นที่กรุงเทพฯ และปริมณฑล สามารถจัดส่งด่วนได้ภายใน 2–3 ชั่วโมงหลังจากยืนยันแบบและชำระเงิน (กรณีช่วงเวลากลางคืนสามารถนัดจัดส่งรอบเช้าวันถัดไปได้ทันที)',
    aEn: 'Wreathlerka accepts orders 24/7 via LINE. For Bangkok, Nonthaburi, Samut Prakan, and Pathum Thani, express delivery takes 2–3 hours after confirmation. Late-night orders can be scheduled for first-morning temple dispatch.'
  },
  {
    qTh: 'สามารถปรับโทนสีและกำหนดงบประมาณเองได้หรือไม่?',
    qEn: 'Can I customize the color palette and budget?',
    aTh: 'ได้แน่นอนครับ ลูกค้าสามารถแจ้งโทนสีที่ต้องการ (เช่น ขาว-เขียว, ขาว-ม่วง, ขาว-ทอง, พาสเทล, ขาวล้วน หรือสีประจำองค์กร) พร้อมระบุงบประมาณที่สะดวก เริ่มต้น 999 บาทขึ้นไป ทีมช่างจัดดอกไม้จะคัดสรรดอกไม้สดใหม่ให้คุ้มค่าที่สุด',
    aEn: 'Yes. You can specify any preferred color palette (White & Green, White & Purple, White & Gold, Pastel, Pure White, or corporate colors) and budget starting from THB 999.'
  },
  {
    qTh: 'มีการถ่ายรูปอัปเดตก่อนจัดส่งและหน้าศาลาไหม?',
    qEn: 'Will I receive photos before dispatch and at the temple pavilion?',
    aTh: 'มีครับ เราส่งภาพถ่ายจริง 2 ขั้นตอนให้ตรวจสอบทาง LINE ได้แก่ (1) ภาพพวงหรีดที่จัดเสร็จพร้อมป้ายชื่อก่อนออกจากสตูดิโอ และ (2) ภาพพวงหรีดเมื่อวางเรียบร้อยที่หน้าศาลาวัด',
    aEn: 'Yes. We send two real-time photo confirmations via LINE: (1) completed wreath with your printed plaque before leaving our studio, and (2) placement confirmation directly at the temple pavilion.'
  },
  {
    qTh: 'อยู่ต่างประเทศสามารถสั่งพวงหรีดส่งที่วัดในกรุงเทพฯ ได้อย่างไร?',
    qEn: 'How can I order from overseas for delivery in Bangkok?',
    aTh: 'ลูกค้าที่อยู่ต่างประเทศสามารถทัก LINE (https://lin.ee/WwTBeTi) เพื่อสั่งซื้อได้ตลอด 24 ชม. รองรับการสื่อสารทั้งภาษาไทยและภาษาอังกฤษ พร้อมรายงานสถานะการจัดส่งด้วยภาพถ่ายอย่างครบถ้วน',
    aEn: 'Overseas clients can easily order 24/7 via our LINE in English or Thai. Simply provide the temple name, pavilion number, and tribute plaque message, and we will handle everything seamlessly with photo updates.'
  }
];

// ============================================================================
// TRANSLATIONS
// ============================================================================
const COPY = {
  th: {
    pageTitle: 'หรีดเลอค่า (Wreathlerka) | พวงหรีดดอกไม้สด ส่งด่วน 24 ชม. กรุงเทพและปริมณฑล',
    pageDesc: 'ร้านพวงหรีด กรุงเทพ หรีดเลอค่า บริการพวงหรีดดอกไม้สดคัดคุณภาพ ปรับโทนสีและงบประมาณได้ ส่งพวงหรีดด่วน 24 ชม. วัดธาตุทอง วัดเทพศิรินทร์ วัดพระศรีมหาธาตุ นนทบุรี สมุทรปราการ ปทุมธานี',
    navCatalog: 'แค็ตตาล็อก',
    navTemples: 'รายชื่อวัด',
    navOrder: 'วิธีสั่งซื้อ',
    navFaq: 'คำถามที่พบบ่อย',
    orderNowLine: 'สั่งด่วนผ่าน LINE',
    heroBadge: 'ดอกไม้สดคัดคุณภาพ • ส่งด่วน 24 ชม.',
    heroH1: 'หรีดเลอค่า',
    heroH1Sub: 'พวงหรีดดอกไม้สด ส่งด่วน 24 ชม.',
    heroH2: 'Fresh Flower Funeral Wreath & Sympathy Flowers in Bangkok',
    heroDesc: 'ร้านพวงหรีด กรุงเทพ คัดสรรดอกไม้สดใหม่ ปรับโทนสีและงบประมาณได้ตามต้องการ พร้อมถ่ายรูปอัปเดตก่อนจัดส่งและเมื่อถึงหน้าศาลาวัด',
    heroCtaPrimary: 'สั่งพวงหรีดผ่าน LINE',
    heroCtaSecondary: 'ดูโทนสีและราคา',
    serviceAreasLabel: 'พื้นที่บริการจัดส่งด่วน:',
    vp1Title: 'ดอกไม้สดคัดคุณภาพ',
    vp1Desc: 'จัดทำใหม่ทุกพวงจากดอกไม้เกรดพรีเมียม สดทนนานตลอดพิธี',
    vp2Title: 'ปรับโทนสีและงบประมาณได้',
    vp2Desc: 'เลือกออกแบบโทนสี ป้ายชื่อ และงบประมาณได้ตามความเหมาะสม',
    vp3Title: 'ถ่ายรูปอัปเดต 2 ขั้นตอน',
    vp3Desc: 'ส่งภาพตรวจสอบก่อนจัดส่ง และภาพยืนยันเมื่อวางหน้าศาลาวัด',
    catalogTitle: 'แค็ตตาล็อกพวงหรีดดอกไม้สด',
    catalogSub: 'เลือกตามโทนสีที่ต้องการ เริ่มต้น 999.- พร้อมป้ายชื่อออกแบบอย่างประณีต',
    filterAllTones: 'ทุกโทนสี',
    startingPriceLabel: 'เริ่มต้น 999.-',
    customPlaqueNote: 'ฟรีป้ายชื่อปรับข้อความได้',
    orderThisWreath: 'สั่งรุ่นนี้ทาง LINE',
    templesTitle: 'พื้นที่จัดส่งวัดยอดนิยม (กรุงเทพฯ และปริมณฑล)',
    templesSub: 'ค้นหาชื่อวัดหรือเขต เพื่อเช็กเวลาจัดส่งด่วนไปยังศาลาวัดที่คุณต้องการ',
    searchTemplePlaceholder: 'ค้นหาชื่อวัด, เขต หรือจังหวัด (เช่น ธาตุทอง, เทพศิรินทร์, ปากเกร็ด)...',
    allProvinces: 'ทุกจังหวัด',
    noTemplesFound: 'สามารถติดต่อสอบถามทาง LINE ได้เลยครับ เราพร้อมจัดส่งพวงหรีดด่วนทุกวัดทั่วไทย',
    orderToTemple: 'ส่งพวงหรีดวัดนี้',
    stepsTitle: 'ขั้นตอนการสั่งพวงหรีดด่วน 3 ขั้นตอน',
    stepsSub: 'สะดวก รวดเร็ว แจ้งรายละเอียดครบจบในแชทเดียว',
    step1Title: '1. เลือกแบบและโทนสี',
    step1Desc: 'เลือกพวงหรีดตามโทนสีหรือระบุงบประมาณที่ต้องการ',
    step2Title: '2. ส่งข้อความป้ายและชื่อวัด',
    step2Desc: 'แจ้งข้อความบนป้ายชื่อ ชื่อวัด และหมายเลขศาลาทาง LINE',
    step3Title: '3. รับภาพถ่ายยืนยัน 2 รอบ',
    step3Desc: 'ตรวจสอบภาพก่อนจัดส่ง และรับภาพเมื่อวางพวงหรีดหน้าศาลาเรียบร้อย',
    faqTitle: 'คำถามที่พบบ่อย (FAQ)',
    faqSub: 'ข้อมูลการจัดส่งด่วน การปรับโทนสี และการสั่งจากต่างประเทศ',
    footerDesc: 'บริการพวงหรีดดอกไม้สด ส่งพวงหรีดด่วน 24 ชม. ครอบคลุมกรุงเทพมหานคร นนทบุรี สมุทรปราการ และปทุมธานี',
    footerNavTitle: 'เมนูหลัก',
    footerContactTitle: 'ติดต่อเรา 24 ชม.',
    footerDeployBtn: 'ดูไฟล์ GitHub Pages & SEO Config'
  },
  en: {
    pageTitle: 'Wreathlerka (หรีดเลอค่า) | Fresh Flower Funeral Wreath Bangkok 24/7',
    pageDesc: 'Fresh flower funeral wreath Bangkok & sympathy flowers delivery. 24/7 temple wreath delivery across Bangkok, Nonthaburi, Samut Prakan, and Pathum Thani with photo updates.',
    navCatalog: 'Catalog',
    navTemples: 'Temples',
    navOrder: 'How to Order',
    navFaq: 'FAQ',
    orderNowLine: 'Order on LINE',
    heroBadge: 'Fresh Studio Flowers • 24/7 Express Delivery',
    heroH1: 'Wreathlerka',
    heroH1Sub: 'Fresh Flower Funeral Wreaths in Bangkok',
    heroH2: 'หรีดเลอค่า — พวงหรีดดอกไม้สด ส่งด่วน 24 ชม. กรุงเทพและปริมณฑล',
    heroDesc: 'Refined sympathy flowers handcrafted from fresh premium blooms. Fully customizable color palettes and budgets with photo confirmations before dispatch and at the temple pavilion.',
    heroCtaPrimary: 'Order via LINE',
    heroCtaSecondary: 'Browse Wreaths',
    serviceAreasLabel: 'Express Delivery Areas:',
    vp1Title: 'Fresh Quality Flowers',
    vp1Desc: 'Handcrafted to order using fresh premium blooms that last through the ceremony.',
    vp2Title: 'Custom Colors & Budgets',
    vp2Desc: 'Tailor color palettes, tribute plaques, and budgets to honor your message.',
    vp3Title: '2-Step Photo Updates',
    vp3Desc: 'Receive real photos before leaving our studio and upon arrival at the pavilion.',
    catalogTitle: 'Fresh Flower Wreath Catalog',
    catalogSub: 'Browse by color tone starting from THB 999. Every wreath includes a custom printed tribute plaque.',
    filterAllTones: 'All Tones',
    startingPriceLabel: 'From 999.-',
    customPlaqueNote: 'Free customizable plaque',
    orderThisWreath: 'Order via LINE',
    templesTitle: 'Bangkok & Perimeter Temple Directory',
    templesSub: 'Search by temple name or district for express 24/7 pavilion delivery times.',
    searchTemplePlaceholder: 'Search temple, district, or province (e.g. That Thong, Thepsirin)...',
    allProvinces: 'All Provinces',
    noTemplesFound: 'Please contact us on LINE — we offer express wreath delivery to every temple across Thailand.',
    orderToTemple: 'Deliver Here',
    stepsTitle: 'How to Order in 3 Simple Steps',
    stepsSub: 'Fast, respectful coordination directly in one LINE chat.',
    step1Title: '1. Select Wreath & Tone',
    step1Desc: 'Choose a floral design by color tone or share your preferred budget.',
    step2Title: '2. Send Plaque & Temple Details',
    step2Desc: 'Share tribute text, temple name, and pavilion number via LINE.',
    step3Title: '3. Receive Photo Confirmations',
    step3Desc: 'Approve pre-dispatch photos and get confirmation at the temple pavilion.',
    faqTitle: 'Frequently Asked Questions',
    faqSub: 'Express delivery times, custom orders, and overseas ordering.',
    footerDesc: 'Fresh flower funeral wreath and sympathy flowers delivery service covering Bangkok, Nonthaburi, Samut Prakan, and Pathum Thani 24/7.',
    footerNavTitle: 'Navigation',
    footerContactTitle: '24/7 Contact',
    footerDeployBtn: 'View GitHub Pages & SEO Files'
  }
};

// ============================================================================
// DEPLOYMENT & SEO SNIPPETS (Ready to copy for GitHub Pages repo)
// ============================================================================
const DEPLOY_SNIPPETS = {
  'vite.config.js': `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Replace '/wreathlerka/' with your GitHub repository name
export default defineConfig({
  plugins: [react()],
  base: '/wreathlerka/',
})`,
  'package.json (scripts)': `{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}`,
  'public/404.html': `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <title>Wreathlerka — Redirecting...</title>
    <script>
      // Single Page App redirect for GitHub Pages
      var pathSegmentsToKeep = 1;
      var l = window.location;
      l.replace(
        l.protocol + '//' + l.hostname + (l.port ? ':' + l.port : '') +
        l.pathname.split('/').slice(0, 1 + pathSegmentsToKeep).join('/') + '/?/' +
        l.pathname.slice(1).split('/').slice(pathSegmentsToKeep).join('/').replace(/&/g, '~and~') +
        (l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : '') +
        l.hash
      );
    </script>
  </head>
  <body></body>
</html>`,
  'public/robots.txt': `User-agent: *
Allow: /
# Replace with custom domain when ready
Sitemap: https://wreathlerka.github.io/wreathlerka/sitemap.xml`,
  'public/sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://wreathlerka.github.io/wreathlerka/</loc>
    <lastmod>2026-12-30</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`,
  'index.html (SEO + JSON-LD)': `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>หรีดเลอค่า (Wreathlerka) | พวงหรีดดอกไม้สด ส่งด่วน 24 ชม. กรุงเทพฯ</title>
    <meta name="description" content="ร้านพวงหรีด กรุงเทพ หรีดเลอค่า พวงหรีดดอกไม้สดคัดคุณภาพ ปรับโทนสีและงบประมาณได้ ส่งด่วน 24 ชม. | Fresh flower funeral wreath Bangkok delivery." />
    <meta property="og:title" content="หรีดเลอค่า (Wreathlerka) | Fresh Flower Funeral Wreath Bangkok" />
    <meta property="og:description" content="พวงหรีดดอกไม้สด ส่งด่วน 24 ชม. กรุงเทพ นนทบุรี สมุทรปราการ ปทุมธานี พร้อมถ่ายรูปอัปเดตก่อนส่งและหน้าศาลา" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Prompt:wght@300;400;500;600&family=Sarabun:wght@400;500&display=swap" rel="stylesheet" />
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Florist",
      "name": "หรีดเลอค่า (Wreathlerka)",
      "description": "Fresh flower funeral wreath & sympathy flowers delivery in Bangkok, Nonthaburi, Samut Prakan, Pathum Thani.",
      "url": "https://wreathlerka.github.io/wreathlerka/",
      "openingHours": "Mo-Su 00:00-23:59",
      "sameAs": [
        "https://www.facebook.com/wreathlerka",
        "https://lin.ee/WwTBeTi"
      ]
    }
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`
};

// ============================================================================
// CUSTOM SVG WREATH ILLUSTRATION (รองรับรูปภาพจริงจาก Facebook พร้อม SVG Fallback)
// ============================================================================
function WreathIllustration({ imageUrl, colors, alt, code, isBestSeller, lang }) {
  const [imgError, setImgError] = useState(false);
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45 + 15);

  if (imageUrl && !imgError) {
    return (
      <div className="relative w-full aspect-[4/3] rounded-t-2xl overflow-hidden bg-[#F4F5F4]">
        <img
          src={imageUrl}
          alt={alt}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 text-[11px] font-medium tracking-wider px-2.5 py-1 rounded-full bg-white/90 text-[#1B3B2B] border border-[#1B3B2B]/10 backdrop-blur-sm">
          {code}
        </span>
        {isBestSeller && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#1B3B2B]/90 text-white border border-white/15 backdrop-blur-sm shadow-sm">
            <Sparkles className="w-3 h-3 text-[#E5C17B]" />
            {lang === 'th' ? 'ขายดี' : 'Best Seller'}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className="relative w-full aspect-[4/3] rounded-t-2xl flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]"
      style={{ backgroundColor: colors.secondary }}
      role="img"
      aria-label={alt}
    >
      <svg
        viewBox="0 0 240 200"
        className="w-4/5 h-4/5 drop-shadow-sm"
        aria-hidden="true"
      >
        {/* Stand easel legs */}
        <path
          d="M90 148 L72 192 M150 148 L168 192 M120 152 L120 190"
          stroke="#5E5245"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Outer foliage wreath ring */}
        <circle
          cx="120"
          cy="94"
          r="58"
          fill="none"
          stroke={colors.ring}
          strokeWidth="22"
          strokeOpacity="0.88"
        />
        {/* Outer floral clusters */}
        {petals.map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const cx = 120 + 56 * Math.cos(rad);
          const cy = 94 + 56 * Math.sin(rad);
          return (
            <g key={`outer-${angle}`}>
              <circle cx={cx} cy={cy} r="13" fill={colors.primary} stroke={colors.accent} strokeWidth="0.8" />
              <circle cx={cx} cy={cy} r="4.5" fill={colors.accent} fillOpacity="0.65" />
            </g>
          );
        })}
        {/* Inner floral accents */}
        {innerPetals.map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const cx = 120 + 44 * Math.cos(rad);
          const cy = 94 + 44 * Math.sin(rad);
          return (
            <circle
              key={`inner-${angle}`}
              cx={cx}
              cy={cy}
              r="7.5"
              fill={angle % 90 === 15 ? colors.accent : colors.primary}
              fillOpacity="0.92"
            />
          );
        })}
        {/* Tribute Plaque Banner */}
        <rect
          x="76"
          y="78"
          width="88"
          height="32"
          rx="4"
          fill="#FFFFFF"
          stroke={colors.ring}
          strokeWidth="1.2"
        />
        <line x1="88" y1="89" x2="152" y2="89" stroke="#C5C9C6" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="96" y1="98" x2="144" y2="98" stroke="#DCE0DD" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      {/* Studio Model Code Badge */}
      <span className="absolute top-3 left-3 text-[11px] font-medium tracking-wider px-2.5 py-1 rounded-full bg-white/90 text-[#1B3B2B] border border-[#1B3B2B]/10 backdrop-blur-sm">
        {code}
      </span>
      {isBestSeller && (
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#1B3B2B]/90 text-white border border-white/15 backdrop-blur-sm shadow-sm">
          <Sparkles className="w-3 h-3 text-[#E5C17B]" />
          {lang === 'th' ? 'ขายดี' : 'Best Seller'}
        </span>
      )}
    </div>
  );
}

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================
export default function App() {
  const [lang, setLang] = useState('th');
  const [selectedTone, setSelectedTone] = useState('all');
  const [visibleCount, setVisibleCount] = useState(12);
  const [templeQuery, setTempleQuery] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('all');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [showDeployModal, setShowDeployModal] = useState(false);
  const [activeSnippet, setActiveSnippet] = useState('vite.config.js');
  const [copiedKey, setCopiedKey] = useState(null);

  const t = COPY[lang];

  // Dynamically update HTML lang, <title>, and <meta name="description"> for SEO
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = t.pageDesc;
  }, [lang, t.pageTitle, t.pageDesc]);

  // Inject Google Fonts cleanly on mount
  useEffect(() => {
    if (!document.getElementById('wreathlerka-fonts')) {
      const link = document.createElement('link');
      link.id = 'wreathlerka-fonts';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Prompt:wght@300;400;500;600&family=Sarabun:wght@400;500&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  // Filtered Catalog
  const filteredCatalog = useMemo(() => {
    return CATALOG_ITEMS.filter((item) => {
      return selectedTone === 'all' || item.tone === selectedTone;
    });
  }, [selectedTone]);

  // Visible Catalog (Pagination for 100+ photos)
  const visibleCatalog = useMemo(() => {
    return filteredCatalog.slice(0, visibleCount);
  }, [filteredCatalog, visibleCount]);

  // Reset visible count when changing color tone filter
  useEffect(() => {
    setVisibleCount(12);
  }, [selectedTone]);
  // Filtered Temples
  const filteredTemples = useMemo(() => {
    const q = templeQuery.trim().toLowerCase();
    return TEMPLES_DATA.filter((temple) => {
      const matchProvince = selectedProvince === 'all' || temple.provinceId === selectedProvince;
      const matchQuery =
        !q ||
        temple.nameTh.toLowerCase().includes(q) ||
        temple.nameEn.toLowerCase().includes(q) ||
        temple.districtTh.toLowerCase().includes(q) ||
        temple.districtEn.toLowerCase().includes(q) ||
        temple.provinceTh.toLowerCase().includes(q) ||
        temple.provinceEn.toLowerCase().includes(q);
      return matchProvince && matchQuery;
    });
  }, [templeQuery, selectedProvince]);

  // Copy helper
  const handleCopy = (key, content) => {
    navigator.clipboard?.writeText(content);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const toneOptions = [
    { id: 'all', th: t.filterAllTones, en: t.filterAllTones },
    { id: 'white-green', th: 'ขาว-เขียว', en: 'White & Green' },
    { id: 'white-blue', th: 'ขาว-ฟ้า', en: 'White & Blue' },
    { id: 'white-yellow', th: 'ขาว-เหลือง', en: 'White & Yellow' },
    { id: 'orange', th: 'ส้ม', en: 'Orange' },
    { id: 'purple-pink', th: 'ม่วง-ชมพู', en: 'Purple & Pink' },
    { id: 'pink', th: 'ชมพู', en: 'Pink' },
    { id: 'pastel', th: 'พาสเทล', en: 'Pastel' },
    { id: 'pure-white', th: 'ขาวล้วน', en: 'Pure White' }
  ];

  return (
    <div
      className="min-h-screen bg-[#0A0A0A] text-[#F2F2F2] selection:bg-white selection:text-[#0A0A0A] pb-20 md:pb-0"
      style={{ fontFamily: "'Prompt', 'Sarabun', 'Inter', sans-serif" }}
    >
      {/* ================================================================= */}
      {/* STICKY HEADER                                                     */}
      {/* ================================================================= */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/85 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-2.5 group">
            <img
              src={BRAND.logoUrl}
              alt={`${BRAND.thName} (${BRAND.enName})`}
              className="h-14 sm:h-16 w-auto object-contain brightness-0 invert scale-150 origin-left transition-transform duration-300 group-hover:scale-[1.6]"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling.style.display = 'flex';
              }}
            />
            <div className="hidden items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-white text-[#0A0A0A] flex items-center justify-center">
                <Flower2 className="w-4 h-4" />
              </div>
              <div className="leading-tight">
                <span className="block font-semibold text-base tracking-tight text-white">
                  {BRAND.thName}
                </span>
                <span className="block text-[10px] tracking-[0.18em] uppercase text-[#A0A0A0]">
                  {BRAND.enName}
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-xs font-medium text-[#B8B8B8]">
            <a href="#catalog" className="px-4 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition-all">{t.navCatalog}</a>
            <a href="#temples" className="px-4 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition-all">{t.navTemples}</a>
            <a href="#how-to-order" className="px-4 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition-all">{t.navOrder}</a>
            <a href="#faq" className="px-4 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition-all">{t.navFaq}</a>
          </nav>

          {/* Right Controls: Language Switcher & LINE CTA */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === 'th' ? 'en' : 'th')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border border-white/[0.12] bg-white/[0.05] hover:bg-white/10 text-white transition-colors"
              aria-label="Switch language"
            >
              <Globe className="w-3.5 h-3.5 text-[#A0A0A0]" />
              <span>{lang === 'th' ? 'TH / EN' : 'EN / TH'}</span>
            </button>

            <a
              href={BRAND.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0A0A0A] text-xs font-medium hover:bg-[#E5E5E5] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t.orderNowLine}</span>
            </a>
          </div>
        </div>
      </header>

      {/* ================================================================= */}
      {/* 1. HERO SECTION                                                   */}
      {/* ================================================================= */}
      <section id="top" className="relative overflow-hidden bg-[#0A0A0A] border-b border-white/[0.08]">
        {/* Subtle Cinematic Top Glow */}
        <div
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full opacity-20 blur-[120px]"
          style={{ background: 'radial-gradient(circle, #3F5A4C 0%, transparent 70%)' }}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 md:pt-28 md:pb-28 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] text-[#D4D4D4] text-[11px] font-medium tracking-wider uppercase mb-8 border border-white/[0.1]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8AB09B]" />
              <span>{t.heroBadge}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.035em] text-white leading-[1.1] mb-5">
              {t.heroH1}
              <span className="block text-xl sm:text-3xl font-light tracking-[-0.015em] text-[#B8B8B8] mt-3.5">
                {t.heroH1Sub}
              </span>
            </h1>

            <h2 className="text-[11px] sm:text-xs font-medium tracking-[0.12em] uppercase text-[#8A8A8A] mb-6">
              {t.heroH2}
            </h2>

            <p className="text-sm sm:text-base text-[#A8A8A8] leading-[1.7] mb-10 max-w-xl mx-auto">
              {t.heroDesc}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
              <a
                href={BRAND.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-[#0A0A0A] font-medium text-sm hover:bg-[#E5E5E5] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.heroCtaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#catalog"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/[0.05] text-white font-medium text-sm border border-white/[0.12] hover:bg-white/10 transition-colors"
              >
                <span>{t.heroCtaSecondary}</span>
              </a>
            </div>

            {/* Service Area Badges */}
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="text-[#8A8A8A] mr-1">{t.serviceAreasLabel}</span>
              {BRAND.serviceAreas.map((area) => (
                <span
                  key={area.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[#D4D4D4] font-medium"
                >
                  <MapPin className="w-3 h-3 text-[#8AB09B]" />
                  {lang === 'th' ? area.th : area.en}
                </span>
              ))}
            </div>
          </div>

          {/* Value Propositions (Open Editorial Layout) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 mt-20 pt-10 border-t border-white/[0.1]">
            {[
              { title: t.vp1Title, desc: t.vp1Desc },
              { title: t.vp2Title, desc: t.vp2Desc },
              { title: t.vp3Title, desc: t.vp3Desc }
            ].map((vp, idx) => (
              <div key={idx} className="space-y-2.5">
                <h3 className="font-semibold text-base tracking-[-0.01em] text-white">
                  {vp.title}
                </h3>
                <p className="text-sm text-[#A0A0A0] leading-[1.75]">
                  {vp.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. FILTERABLE CATALOG BY COLOR TONE                               */}
      {/* ================================================================= */}
      <section id="catalog" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-[-0.02em]">
              {t.catalogTitle}
            </h2>
            <p className="text-sm text-[#A0A0A0] mt-2">{t.catalogSub}</p>
          </div>
        </div>

        {/* Pill Filters */}
        <div className="bg-[#121212] border border-white/[0.08] rounded-2xl p-3 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Tone Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            {toneOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSelectedTone(opt.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  selectedTone === opt.id
                    ? 'bg-white text-[#0A0A0A]'
                    : 'bg-white/[0.04] text-[#B8B8B8] hover:bg-white/[0.1] hover:text-white'
                }`}
              >
                {lang === 'th' ? opt.th : opt.en}
              </button>
            ))}
          </div>

          <div className="px-4 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[#D4D4D4] text-xs font-medium shrink-0 self-start sm:self-auto">
            {t.startingPriceLabel}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCatalog.map((item) => (
            <article
              key={item.id}
              className="group bg-[#121212] border border-white/[0.08] rounded-2xl overflow-hidden flex flex-col hover:border-white/25 transition-colors duration-200"
            >
              <WreathIllustration
                imageUrl={item.imageUrl}
                colors={item.colors}
                alt={lang === 'th' ? item.altTh : item.altEn}
                code={item.code}
                isBestSeller={item.isBestSeller}
                lang={lang}
              />

              <div className="p-6 flex-1 flex flex-col">
                <div className="mb-3">
                  <span className="text-[11px] font-medium text-[#8A8A8A] uppercase tracking-wider">
                    {lang === 'th' ? item.toneTh : item.toneEn}
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-white mt-0.5">
                    {lang === 'th' ? item.titleTh : item.titleEn}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] text-[#A0A0A0] mb-5 flex-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8AB09B]" />
                  <span>{t.customPlaqueNote}</span>
                </div>

                <a
                  href={BRAND.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-white text-[#0A0A0A] text-xs font-medium hover:bg-[#E5E5E5] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{t.orderThisWreath}</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Load More Button (สำหรับรองรับรูป 100+ รูป) */}
        {visibleCount < filteredCatalog.length && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white/[0.06] border border-white/[0.14] text-white text-xs font-medium hover:bg-white hover:text-[#0A0A0A] transition-colors"
            >
              <span>
                {lang === 'th'
                  ? `ดูแบบเพิ่มเติม (${filteredCatalog.length - visibleCount} แบบ)`
                  : `Load More (${filteredCatalog.length - visibleCount} more)`}
              </span>
            </button>
          </div>
        )}
      </section>

      {/* ================================================================= */}
      {/* 3. BILINGUAL TEMPLE DIRECTORY (SEO HUB)                           */}
      {/* ================================================================= */}
      <section id="temples" className="bg-white border-y border-[#1B3B2B]/8 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#1B3B2B] tracking-tight">
              {t.templesTitle}
            </h2>
            <p className="text-sm text-[#566A5F] mt-1.5">{t.templesSub}</p>
          </div>

          {/* Search & Province Filter */}
          <div className="flex flex-col md:flex-row gap-3 mb-8">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#566A5F] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={templeQuery}
                onChange={(e) => setTempleQuery(e.target.value)}
                placeholder={t.searchTemplePlaceholder}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF9F6] border border-[#1B3B2B]/15 text-sm text-[#1B3B2B] placeholder:text-[#7B8B82] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/20"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedProvince('all')}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-medium border transition-colors ${
                  selectedProvince === 'all'
                    ? 'bg-[#1B3B2B] text-white border-[#1B3B2B]'
                    : 'bg-[#FAF9F6] text-[#3A4D43] border-[#1B3B2B]/12'
                }`}
              >
                {t.allProvinces}
              </button>
              {BRAND.serviceAreas.map((area) => (
                <button
                  key={area.id}
                  onClick={() => setSelectedProvince(area.id)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-medium border transition-colors ${
                    selectedProvince === area.id
                      ? 'bg-[#1B3B2B] text-white border-[#1B3B2B]'
                      : 'bg-[#FAF9F6] text-[#3A4D43] border-[#1B3B2B]/12'
                  }`}
                >
                  {lang === 'th' ? area.th : area.en}
                </button>
              ))}
            </div>
          </div>

          {/* Temple Cards */}
          {filteredTemples.length === 0 ? (
            <div className="text-center py-12 px-4 rounded-2xl bg-[#FAF9F6] border border-[#1B3B2B]/10 text-sm text-[#566A5F]">
              {t.noTemplesFound}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTemples.map((temple) => (
                <div
                  key={temple.id}
                  className="group bg-[#FAF9F6] border border-black/[0.06] rounded-2xl p-5 flex flex-col justify-between hover:bg-white hover:border-[#1B3B2B]/25 transition-colors duration-200"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h3 className="font-semibold text-sm text-[#1B3B2B]">
                        {lang === 'th' ? temple.nameTh : temple.nameEn}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-[#E8F0EC] text-[#1B3B2B] shrink-0">
                        <Clock className="w-2.5 h-2.5" />
                        {temple.deliveryTime}
                      </span>
                    </div>
                    <p className="text-xs text-[#566A5F] mb-2">
                      {lang === 'th' ? temple.nameEn : temple.nameTh}
                    </p>
                    <p className="text-xs text-[#4A5C52] flex items-center gap-1.5 mb-3">
                      <MapPin className="w-3.5 h-3.5 text-[#4C7A61] shrink-0" />
                      <span>
                        {lang === 'th'
                          ? `${temple.districtTh}, ${temple.provinceTh}`
                          : `${temple.districtEn}, ${temple.provinceEn}`}
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#1B3B2B]/8">
                    <span className="text-[11px] text-[#566A5F]">{temple.pavilions}</span>
                    <a
                      href={BRAND.lineUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1B3B2B] hover:underline"
                    >
                      <span>{t.orderToTemple}</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SEO Hub: 50 Bangkok Districts (Clickable to filter) */}
          <div className="mt-12 pt-8 border-t border-[#1B3B2B]/10">
            <h3 className="text-sm font-semibold text-[#1B3B2B] mb-3">
              {lang === 'th'
                ? 'พื้นที่จัดส่งพวงหรีดด่วน ครบทั้ง 50 เขตในกรุงเทพมหานคร (คลิกเพื่อค้นหา)'
                : 'Express Wreath Delivery Across All 50 Bangkok Districts (Click to filter)'}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {BKK_DISTRICTS.map((district) => (
                <button
                  key={district}
                  type="button"
                  onClick={() => {
                    setSelectedProvince('bkk');
                    setTempleQuery(district);
                  }}
                  className="px-2.5 py-1 rounded-full text-[11px] bg-[#FAF9F6] border border-[#1B3B2B]/10 text-[#3A4D43] hover:bg-[#1B3B2B] hover:text-white transition-colors"
                >
                  เขต{district}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. HOW TO ORDER (3 STEPS)                                         */}
      {/* ================================================================= */}
      <section id="how-to-order" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="inline-block text-[11px] font-mono uppercase tracking-[0.14em] text-[#8AB09B] mb-2">
            Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-[-0.02em]">
            {t.stepsTitle}
          </h2>
          <p className="text-sm text-[#A0A0A0] mt-2">{t.stepsSub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black/[0.06] border border-black/[0.06] rounded-2xl overflow-hidden">
          {[
            { icon: Flower2, title: t.step1Title, desc: t.step1Desc },
            { icon: MessageCircle, title: t.step2Title, desc: t.step2Desc },
            { icon: Camera, title: t.step3Title, desc: t.step3Desc }
          ].map((step, idx) => (
            <div
              key={idx}
              className="bg-white p-8 flex flex-col items-start text-left"
            >
              <div className="w-full flex items-center justify-between mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#FAF9F6] border border-black/[0.06] text-[#1B3B2B] flex items-center justify-center">
                  <step.icon className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-mono text-[#8A948E]">STEP 0{idx + 1}</span>
              </div>
              <h3 className="font-semibold text-base text-[#1B3B2B] mb-2 tracking-[-0.01em]">{step.title}</h3>
              <p className="text-xs sm:text-sm text-[#566A5F] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. BILINGUAL FAQ (ACCORDION)                                      */}
      {/* ================================================================= */}
      <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 pb-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
            {t.faqTitle}
          </h2>
          <p className="text-sm text-[#A0A0A0] mt-1.5">{t.faqSub}</p>
        </div>

        <div className="space-y-3">
          {FAQ_DATA.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-[#1B3B2B]/10 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-medium text-sm text-[#1B3B2B]">
                    {lang === 'th' ? faq.qTh : faq.qEn}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#4C7A61] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#566A5F] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-[#4A5C52] leading-relaxed border-t border-[#1B3B2B]/6 pt-3">
                    {lang === 'th' ? faq.aTh : faq.aEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. FOOTER (NAP + LINKS)                                           */}
      {/* ================================================================= */}
      <footer className="bg-[#141414] text-[#E5E5E5] pt-14 pb-24 md:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <img
                  src={BRAND.logoUrl}
                  alt={`${BRAND.thName} (${BRAND.enName})`}
                  className="h-14 w-auto object-contain brightness-0 invert scale-125 origin-left"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                    <Flower2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="block font-semibold text-base text-white">
                      {BRAND.thName} ({BRAND.enName})
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#C7D6CE] leading-relaxed max-w-sm">
                {t.footerDesc}
              </p>
            </div>

            <div>
              <h4 className="font-medium text-sm text-white mb-3">{t.footerNavTitle}</h4>
              <ul className="space-y-2 text-xs text-[#C7D6CE]">
                <li><a href="#catalog" className="hover:text-white transition-colors">{t.navCatalog}</a></li>
                <li><a href="#temples" className="hover:text-white transition-colors">{t.navTemples}</a></li>
                <li><a href="#how-to-order" className="hover:text-white transition-colors">{t.navOrder}</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">{t.navFaq}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-sm text-white mb-3">{t.footerContactTitle}</h4>
              <ul className="space-y-2.5 text-xs text-[#C7D6CE]">
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#9AB8A8]" />
                  <span>{lang === 'th' ? BRAND.hoursTh : BRAND.hoursEn}</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#9AB8A8]" />
                  <span>{lang === 'th' ? BRAND.locationTh : BRAND.locationEn}</span>
                </li>
                <li>
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#9AB8A8]" />
                    <span>โทร: {BRAND.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.lineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#9AB8A8]" />
                    <span>LINE: {BRAND.lineId} (lin.ee/WwTBeTi)</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#9AB8A8]" />
                    <span>Facebook: wreathlerka</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#9AB8A8]">
            <span>© 2026 {BRAND.thName} ({BRAND.enName}). All rights reserved.</span>
            <button
              onClick={() => setShowDeployModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>{t.footerDeployBtn}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* ================================================================= */}
      {/* STICKY MOBILE FLOATING CTAs                                       */}
      {/* ================================================================= */}
      <div className="fixed bottom-4 left-4 right-4 z-50 flex md:hidden items-center gap-2.5">
        <a
          href={BRAND.messengerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#181818] text-white border border-white/15 shadow-lg text-xs font-medium"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Messenger</span>
        </a>
        <a
          href={BRAND.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-[1.6] inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-white text-[#0A0A0A] shadow-lg text-xs font-medium"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{t.orderNowLine}</span>
        </a>
      </div>

      {/* ================================================================= */}
      {/* GITHUB PAGES & SEO CONFIG MODAL                                   */}
      {/* ================================================================= */}
      {showDeployModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-4 sm:p-5 border-b border-[#1B3B2B]/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-[#1B3B2B]" />
                <h3 className="font-semibold text-sm sm:text-base text-[#1B3B2B]">
                  GitHub Pages & Technical SEO Config Files
                </h3>
              </div>
              <button
                onClick={() => setShowDeployModal(false)}
                className="p-1.5 rounded-full hover:bg-[#FAF9F6] text-[#566A5F]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 p-3 bg-[#FAF9F6] border-b border-[#1B3B2B]/10">
              {Object.keys(DEPLOY_SNIPPETS).map((filename) => (
                <button
                  key={filename}
                  onClick={() => setActiveSnippet(filename)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    activeSnippet === filename
                      ? 'bg-[#1B3B2B] text-white'
                      : 'bg-white text-[#3A4D43] border border-[#1B3B2B]/10 hover:bg-[#E8F0EC]'
                  }`}
                >
                  {filename}
                </button>
              ))}
            </div>

            <div className="p-4 overflow-y-auto flex-1 bg-[#14231B] text-[#E8F0EC] relative">
              <button
                onClick={() => handleCopy(activeSnippet, DEPLOY_SNIPPETS[activeSnippet])}
                className="sticky top-0 float-right inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs transition-colors"
              >
                {copiedKey === activeSnippet ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === activeSnippet ? 'Copied' : 'Copy'}</span>
              </button>
              <pre className="text-xs font-mono leading-relaxed whitespace-pre-wrap pr-16">
                {DEPLOY_SNIPPETS[activeSnippet]}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}