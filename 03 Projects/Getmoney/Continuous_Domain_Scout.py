import socket
import time
import random
import webbrowser

print("🚀 เริ่มต้นระบบ Continuous Domain Scout...")
print("กำลังสแกนหาโดเมนเนมที่ว่าง (จะทำงานไปเรื่อยๆ จนกว่าจะเจอ)...")
print("-" * 50)

# คำศัพท์ที่คนนิยมนำมาประกอบชื่อโดเมน (ทำกำไรได้ดี)
prefixes = ['ai', 'crypto', 'smart', 'tech', 'meta', 'cyber', 'web3', 'bkk', 'thai', 'global']
suffixes = ['hub', 'lab', 'network', 'space', 'zone', 'pay', 'shop', 'base', 'core']

def check_domain_availability(domain):
    try:
        socket.gethostbyname(domain)
        return False # ไม่ว่าง
    except socket.gaierror:
        return True # ว่าง!

while True:
    # สุ่มสร้างชื่อโดเมนที่ดูมีมูลค่า
    p = random.choice(prefixes)
    s = random.choice(suffixes)
    num = random.randint(1, 99)
    domain_to_check = f"{p}{s}{num}.com"
    
    print(f"🔍 สแกน: {domain_to_check.ljust(25)}", end="", flush=True)
    
    if check_domain_availability(domain_to_check):
        print(" 🟢 [ว่าง! พร้อมจดทะเบียน]")
        print(f"\\n🎉 พบโดเมนว่างแล้ว: {domain_to_check}")
        print("กำลังเปิดหน้าเว็บ Namecheap เพื่อให้คุณเข้าจดทะเบียน...")
        
        # เปิดหน้าจอเบราว์เซอร์อัตโนมัติ
        buy_url = f"https://www.namecheap.com/domains/registration/results/?domain={domain_to_check}"
        webbrowser.open(buy_url)
        
        break # หยุดการทำงานเมื่อเจออันที่ว่างแล้ว
    else:
        print(" 🔴 [ไม่ว่าง]")
    
    time.sleep(0.5) # หน่วงเวลาเล็กน้อย
