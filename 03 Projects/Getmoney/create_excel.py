import pandas as pd
import os

# Define the data
data = [
    {
        "ชื่อสินค้า (Specific Product)": "AI Pet Vital Health Monitor Collar",
        "ต้นทุนต่างประเทศ (บาท)": "450 - 800",
        "ราคาขายในไทย (บาท)": "1,890 - 2,900",
        "แพลตฟอร์มที่แนะนำ": "1688 / Taobao",
        "เหตุผลที่คนยอมจ่าย (Pain Point & Value)": "Pet Humanization: เจ้าของสัตว์เลี้ยงกังวลเรื่องสุขภาพ AI ช่วยแจ้งเตือนก่อนป่วยหนัก ลดค่าหมอหลักหมื่น"
    },
    {
        "ชื่อสินค้า (Specific Product)": "mmWave Human Presence Sensor",
        "ต้นทุนต่างประเทศ (บาท)": "180 - 350",
        "ราคาขายในไทย (บาท)": "890 - 1,350",
        "แพลตฟอร์มที่แนะนำ": "1688 / AliExpress",
        "เหตุผลที่คนยอมจ่าย (Pain Point & Value)": "Smart Home: ตรวจจับได้ละเอียดแม้การหายใจ แก้ปัญหาไฟดับเองเวลาผู้อยู่อาศัยนั่งนิ่งๆ"
    },
    {
        "ชื่อสินค้า (Specific Product)": "Vagus Nerve Stimulator (VNS) Wearable",
        "ต้นทุนต่างประเทศ (บาท)": "650 - 1,200",
        "ราคาขายในไทย (บาท)": "2,900 - 4,500",
        "แพลตฟอร์มที่แนะนำ": "Amazon (US) / 1688",
        "เหตุผลที่คนยอมจ่าย (Pain Point & Value)": "Mental Wellness: ช่วยลดความเครียด/Burnout ทันทีด้วยเทคโนโลยี Biohacking มีมูลค่าทางจิตใจสูง"
    },
    {
        "ชื่อสินค้า (Specific Product)": "Modular Magnetic Invisible Cable Kit",
        "ต้นทุนต่างประเทศ (บาท)": "120 - 250",
        "ราคาขายในไทย (บาท)": "690 - 990",
        "แพลตฟอร์มที่แนะนำ": "1688 / Taobao",
        "เหตุผลที่คนยอมจ่าย (Pain Point & Value)": "Desk Setup (Aesthetic): แม่เหล็กช่วยให้จัดระเบียบสายไฟใต้โต๊ะได้สวยงามและรวดเร็ว ไม่ต้องเจาะโต๊ะ"
    },
    {
        "ชื่อสินค้า (Specific Product)": "Smart Cooling/Heating Weighted Eye Mask",
        "ต้นทุนต่างประเทศ (บาท)": "250 - 450",
        "ราคาขายในไทย (บาท)": "1,200 - 1,850",
        "แพลตฟอร์มที่แนะนำ": "AliExpress / 1688",
        "เหตุผลที่คนยอมจ่าย (Pain Point & Value)": "Sleep Optimization: ผสมผสานน้ำหนักถ่วงและการคุมอุณหภูมิผ่าน App ช่วยให้คนหลับยากนอนหลับได้ดีขึ้น"
    }
]

# Create DataFrame
df = pd.DataFrame(data)

# Define output path (CamelCase directory)
output_dir = r"C:\Host\03 Projects\GetMoney"
output_file = os.path.join(output_dir, "NicheProductAnalysis2026.xlsx")

# Write to Excel
try:
    with pd.ExcelWriter(output_file, engine='openpyxl') as writer:
        df.to_excel(writer, index=False, sheet_name='NicheProducts')
    print(f"SUCCESS: File saved at {output_file}")
except Exception as e:
    print(f"ERROR: {e}")
