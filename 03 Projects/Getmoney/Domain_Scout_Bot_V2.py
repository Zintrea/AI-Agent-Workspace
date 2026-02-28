import requests
import socket
import time
import json
from datetime import datetime

# 1. Configuration & Data Sources
# (ในทางปฏิบัติ คุณสามารถเพิ่ม API Keys ของ WhoisXML หรือ Moz ได้ที่นี่)
DATA_SOURCE_URL = "https://raw.githubusercontent.com/frizar/expired-domains/master/domains.txt" # ตัวอย่างลิสต์โดเมนที่เพิ่งหมดอายุจาก Public Repo

print(f"🚀 [V2.0] กำลังเริ่มต้นระบบ Live Digital Asset Scout - {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
print("-" * 60)

def fetch_live_domains():
    """ฟังก์ชันดึงข้อมูลโดเมนที่ 'หลุด' ออกมาจากระบบจริงๆ จากเน็ต"""
    try:
        print(f"🌐 กำลังดึงข้อมูลจากแหล่งข้อมูลภายนอก...")
        response = requests.get(DATA_SOURCE_URL, timeout=10)
        if response.status_code == 200:
            # ดึงมาแค่ 10-20 ตัวแรกเพื่อความเร็วในการสแกน
            all_domains = response.text.splitlines()
            return [d.strip() for d in all_domains if d.strip()][:15]
        return []
    except Exception as e:
        print(f"❌ Error fetching data: {e}")
        return []

def check_domain_availability(domain):
    """ฟังก์ชันตรวจสอบ DNS แบบความเร็วสูง (Fast Probe)"""
    try:
        socket.gethostbyname(domain)
        return False # มี IP = ยังมีเจ้าของ
    except socket.gaierror:
        return True # ไม่มี IP = มีโอกาสว่างให้เรา 'เสียบ'

def evaluate_market_value(domain):
    """ฟังก์ชันประเมินมูลค่าทางธุรกิจ (Market Valuation Model)"""
    score = 0
    # ชื่อสั้น = แพง (เหรียญทอง)
    if len(domain.split('.')[0]) <= 8:
        score += 1500
    # คำค้นหายอดฮิต = มูลค่าเพิ่ม
    keywords = ['ai', 'tech', 'crypto', 'pay', 'shop', 'smart', 'thai', 'bkk']
    for kw in keywords:
        if kw in domain.lower():
            score += 800
    # .com มีค่ามากกว่านามสกุลอื่น
    if domain.endswith('.com'):
        score += 500
        
    return score + 100 # พื้นฐานขั้นต่ำ $100

# 2. Main Scanning Loop
live_list = fetch_live_domains()
print(f"✅ ดึงข้อมูลสำเร็จ! พบรายการรอตรวจสอบ: {len(live_list)} รายการ")
print("-" * 60)

found_gold = []

for domain in live_list:
    print(f"🔍 สแกน: {domain.ljust(30)}", end="", flush=True)
    
    is_available = check_domain_availability(domain)
    
    if is_available:
        value = evaluate_market_value(domain)
        print(f" 🟢 [ว่าง!] คาดการณ์มูลค่า: ${value:,.0f}")
        found_gold.append({"domain": domain, "value": value})
    else:
        print(f" 🔴 [ไม่ว่าง]")
    
    time.sleep(0.5) # ป้องกันการโดนแบนจาก DNS Server

# 3. Final Report
print("-" * 60)
print(f"🎯 สแกนเสร็จสิ้น! พบขุมทรัพย์ที่คนมองข้าม: {len(found_gold)} ชิ้น")
for item in sorted(found_gold, key=lambda x: x['value'], reverse=True):
    print(f"   💰 {item['domain']} -> ประมาณ {item['value']*35:,.0f} บาท")

print("-" * 60)
print("👉 ขั้นตอนต่อไป: เข้าไปจดทะเบียนโดเมนเหล่านี้ที่ Namecheap หรือ GoDaddy ก่อนที่คนอื่นจะเห็น!")
