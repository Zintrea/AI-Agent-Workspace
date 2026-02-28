import requests
import time
import socket

print("🚀 เริ่มต้นระบบ Digital Asset Scout (Domain Flipping Analyzer)...")
print("-" * 50)

# 1. รายชื่อโดเมนสมมติที่บอทดึงมาจากฐานข้อมูล 'กำลังจะหมดอายุ' ของวันนี้
# (ในระบบจริง บอทจะดึงมาจาก API ของ ExpiredDomains.net หรือ Whois XML)
target_domains = [
    "thai-tech-news-2021.com",
    "bkk-coffee-review.net",
    "crypto-thailand-hub.org",
    "abandoned-startup-idea.com",
    "google.com" # ใส่มาเพื่อทดสอบว่าบอทรู้ว่าเว็บนี้มีเจ้าของ
]

def check_domain_availability(domain):
    """ฟังก์ชันตรวจสอบว่าโดเมนว่างให้เรา 'เสียบ' ซื้อได้หรือไม่"""
    try:
        # วิธีตรวจสอบเบื้องต้นแบบเร็วที่สุด (Fast DNS Check)
        socket.gethostbyname(domain)
        return False # ถ้าหา IP เจอ แปลว่ายังมีคนใช้งานอยู่ (ไม่ว่าง)
    except socket.gaierror:
        # ถ้าหาไม่เจอ มีโอกาสสูงมากที่โดเมนจะว่าง หรือ DNS ถูกถอดแล้ว!
        return True

def analyze_domain_value(domain):
    """ฟังก์ชันจำลองการประเมินมูลค่า (ในความเป็นจริงจะใช้ Moz หรือ Ahrefs API)"""
    # จำลองการให้คะแนนจากความยาวของชื่อและ Keyword
    base_value = 100 # มูลค่าเริ่มต้น 100 USD
    if len(domain) < 15:
        base_value += 500 # ชื่อสั้น ราคาแพง
    if "crypto" in domain or "tech" in domain:
        base_value += 1000 # Keyword ยอดฮิต
        
    return base_value

# 2. เริ่มการสแกนแบบอัตโนมัติ
found_opportunities = []

for domain in target_domains:
    print(f"🔍 กำลังสแกนตรวจสอบ: {domain}...")
    time.sleep(1) # หน่วงเวลาเล็กน้อยไม่ให้เซิร์ฟเวอร์แบน
    
    is_available = check_domain_availability(domain)
    
    if is_available:
        est_value = analyze_domain_value(domain)
        print(f"   🟢 [พบช่องว่าง!] โดเมนว่าง! คาดการณ์มูลค่าขายต่อ: ${est_value} (ประมาณ {est_value * 35:,.0f} บาท)")
        found_opportunities.append({"domain": domain, "value": est_value})
    else:
        print(f"   🔴 ไม่ว่าง (มีเจ้าของแล้ว)")

print("-" * 50)
print(f"🎯 สแกนเสร็จสิ้น พบเหรียญที่ตกอยู่บนพื้น: {len(found_opportunities)} ชิ้น")
if found_opportunities:
    print("เตรียมตัวเข้าซื้อผ่าน Namecheap หรือ GoDaddy ทันที!")
