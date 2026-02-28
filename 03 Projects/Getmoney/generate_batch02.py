import pandas as pd
import os

# Define the Batch 02 Data (2026 Trends)
data = [
    {
        "ชื่อสินค้า (Specific Product)": "AI Smart Pill Box (NFC/LINE Notification)",
        "ต้นทุนต่างประเทศ (บาท)": "180 - 320",
        "ราคาขายในไทย (บาท)": "1,290 - 1,850",
        "แพลตฟอร์มที่แนะนำ": "1688 / Taobao",
        "เหตุผลที่คนยอมจ่าย (Pain Point & Value)": "Aging Society: ลูกหลานที่ทำงานไกลบ้านกังวลเรื่องการกินยาของผู้สูงอายุ ระบบแจ้งเตือนผ่าน LINE มีคุณค่าทางจิตใจสูง"
    },
    {
        "ชื่อสินค้า (Specific Product)": "Pocket-sized Peltier Neck Cooler/Heater",
        "ต้นทุนต่างประเทศ (บาท)": "250 - 450",
        "ราคาขายในไทย (บาท)": "1,500 - 2,200",
        "แพลตฟอร์มที่แนะนำ": "1688 / AliExpress",
        "เหตุผลที่คนยอมจ่าย (Pain Point & Value)": "Climate Change: อากาศไทยร้อนจัด สินค้าแก้ร้อนแบบพกพาที่น้ำหนักเบาและเย็นจริง (ไม่ใช่แค่พัดลม) ตอบโจทย์คนเดินทาง"
    },
    {
        "ชื่อสินค้า (Specific Product)": "Invisible Bio-Feedback Posture Sensor",
        "ต้นทุนต่างประเทศ (บาท)": "120 - 220",
        "ราคาขายในไทย (บาท)": "850 - 1,150",
        "แพลตฟอร์มที่แนะนำ": "1688 / Taobao",
        "เหตุผลที่คนยอมจ่าย (Pain Point & Value)": "Office Syndrome: คนไทยเจ็บหลังจากการก้มเล่นมือถือ/คอมฯ เยอะ เซนเซอร์จิ๋วแปะหลังคอช่วยแก้ปัญหาต้นเหตุโดยไม่ต้องใส่เสื้อพยุง"
    },
    {
        "ชื่อสินค้า (Specific Product)": "AI Freshness Pet Feeder Bowl",
        "ต้นทุนต่างประเทศ (บาท)": "350 - 600",
        "ราคาขายในไทย (บาท)": "1,950 - 2,800",
        "แพลตฟอร์มที่แนะนำ": "1688 / Taobao",
        "เหตุผลที่คนยอมจ่าย (Pain Point & Value)": "Pet Humanization: เจ้าของสุนัข/แมวสายเปย์กังวลเรื่องอาหารบูดในหน้าร้อน ชามที่วิเคราะห์ความสดได้ช่วยให้สบายใจขึ้นมาก"
    },
    {
        "ชื่อสินค้า (Specific Product)": "Modular Magnetic Kinetic Desk Toy (Zen Edition)",
        "ต้นทุนต่างประเทศ (บาท)": "80 - 180",
        "ราคาขายในไทย (บาท)": "650 - 990",
        "แพลตฟอร์มที่แนะนำ": "1688 / Taobao / Amazon",
        "เหตุผลที่คนยอมจ่าย (Pain Point & Value)": "Mental Wellness: สินค้าแนว 'Fidget' ระดับพรีเมียม ช่วยลดความเครียดบนโต๊ะทำงาน มีดีไซน์มินิมอล ขายความเป็น Lifestyle"
    }
]

# Create DataFrame
df = pd.DataFrame(data)

# Output Path
output_dir = r"C:\Host\03 Projects\GetMoney"
output_file = os.path.join(output_dir, "NicheAnalysis_Batch02_2026.xlsx")

# Save to Excel
try:
    with pd.ExcelWriter(output_file, engine='openpyxl') as writer:
        df.to_excel(writer, index=False, sheet_name='Niche_Batch02')
    print(f"SUCCESS: File saved at {output_file}")
except Exception as e:
    print(f"ERROR: {e}")
