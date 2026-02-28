import pandas as pd
import os
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, PatternFill, Border, Side

# Define the Deep Data (Batch 02 - Professional Report)
data = [
    {
        "ID": "P01",
        "ชื่อสินค้า (Specific Product)": "AI Smart Pill Box (NFC/LINE Notification)",
        "กลุ่มเป้าหมาย (Target Group)": "ลูกหลานวัยทำงาน (Working Adults) ที่ดูแลผู้สูงอายุทางไกล",
        "ต้นทุนต่างประเทศ (1688)": "180 - 320 บาท",
        "ราคาขายในไทย (Shopee/TikTok)": "1,290 - 1,850 บาท",
        "กำไรสุทธิ (โดยประมาณ)": "300% - 500%",
        "คำค้นหา (1688 Keywords)": "智能药盒 联动微信/LINE (Smart Pill Box Wechat/LINE)",
        "แหล่งที่มาแนะนำ": "1688 (Shenzhen/Guangzhou Electronics)",
        "Pain Point ที่แก้": "ความกังวลของลูกหลานว่าพ่อแม่ลืมกินยา สินค้าแจ้งเตือนผ่าน LINE ทันทีที่เปิดกล่องยา",
        "Logistics & Shipping": "เบา (150g), ไม่แตกหักง่าย, ขนาดเล็ก (10x10 cm)",
        "Marketing Hook 2026": "ดูแลพ่อแม่จากที่ไหนก็ได้ แจ้งเตือนผ่าน LINE ทันทีที่คุณแม่ลืมกินยา",
        "เหตุผลที่คู่แข่งน้อย": "ต้องมี Know-how เรื่องการตั้งค่า App และความเชื่อมั่นในแบรนด์ (Confidence Commerce)"
    },
    {
        "ID": "P02",
        "ชื่อสินค้า (Specific Product)": "Pocket-sized Peltier Neck Cooler (Ultra-Light)",
        "กลุ่มเป้าหมาย (Target Group)": "คนใช้ขนส่งสาธารณะ, นักกอล์ฟ, พนักงานบริษัทที่เดินตากแดด",
        "ต้นทุนต่างประเทศ (1688)": "250 - 450 บาท",
        "ราคาขายในไทย (Shopee/TikTok)": "1,500 - 2,200 บาท",
        "กำไรสุทธิ (โดยประมาณ)": "250% - 400%",
        "คำค้นหา (1688 Keywords)": "半导体制冷挂脖 2026轻量化 (Peltier Neck Cooler 2026 Light)",
        "แหล่งที่มาแนะนำ": "1688 (Ningbo/Shenzhen Appliance Factories)",
        "Pain Point ที่แก้": "พัดลมคล้องคอแบบเดิมแค่เป่าลมอุ่นๆ สินค้านี้ใช้แผ่นทำความเย็นจริง (Peltier) ช่วยลดอุณหภูมิร่างกายทันที",
        "Logistics & Shipping": "น้ำหนัก ~200g, มีแบตเตอรี่ (ต้องส่งทางรถ LCL), ไม่แตกหักง่าย",
        "Marketing Hook 2026": "พกพาความเย็น 16 องศาไปทุกที่ สยบโลกร้อนประเทศไทย เย็นจริงไม่ต้องง้อพัดลม",
        "เหตุผลที่คู่แข่งน้อย": "คนส่วนใหญ่ยังขายพัดลมราคาถูก คุณภาพต่ำ ตลาด High-end Peltier ยังมีช่องว่าง"
    },
    {
        "ID": "P03",
        "ชื่อสินค้า (Specific Product)": "Invisible Bio-Feedback Posture Sensor",
        "กลุ่มเป้าหมาย (Target Group)": "หนุ่มสาวออฟฟิศ, Gamer, วัยรุ่นที่มีปัญหาไหล่ห่อ",
        "ต้นทุนต่างประเทศ (1688)": "120 - 220 บาท",
        "ราคาขายในไทย (Shopee/TikTok)": "850 - 1,150 บาท",
        "กำไรสุทธิ (โดยประมาณ)": "300% - 450%",
        "คำค้นหา (1688 Keywords)": "姿态矫正 智能感应 隐形 (Posture Sensor Smart Invisible)",
        "แหล่งที่มาแนะนำ": "1688 / AliExpress (Health Tech OEM)",
        "Pain Point ที่แก้": "สายพยุงหลังใส่แล้วอึดอัดและเห็นชัด ตัวนี้เป็นเซนเซอร์จิ๋วแปะหลังคอ สั่นเบาๆ เตือนให้ยืดตัวเมื่อก้ม",
        "Logistics & Shipping": "เบามาก (25g), ขนาดเท่าเหรียญ 10, ค่าส่งถูกที่สุด",
        "Marketing Hook 2026": "แก้หลังค่อมแบบไม่ให้ใครรู้ เซนเซอร์อัจฉริยะที่ช่วยจัดบุคลิกภาพคุณใน 21 วัน",
        "เหตุผลที่คู่แข่งน้อย": "เป็นสินค้าแนว Tech-Health ที่ต้องใช้การอธิบายผลลัพธ์เชิงวิทยาศาสตร์ ร้านค้าทั่วไปทำไม่ได้"
    },
    {
        "ID": "P04",
        "ชื่อสินค้า (Specific Product)": "AI Freshness Pet Feeder Bowl (Heat-Check)",
        "กลุ่มเป้าหมาย (Target Group)": "ทาสแมว/สุนัข (Pet Parents) ที่ทำงานนอกบ้าน",
        "ต้นทุนต่างประเทศ (1688)": "350 - 600 บาท",
        "ราคาขายในไทย (Shopee/TikTok)": "1,950 - 2,800 บาท",
        "กำไรสุทธิ (โดยประมาณ)": "300% - 400%",
        "คำค้นหา (1688 Keywords)": "AI 宠物碗 新鲜度监测 (AI Pet Bowl Freshness Monitor)",
        "แหล่งที่มาแนะนำ": "1688 (Guangzhou Pet Supplies Cluster)",
        "Pain Point ที่แก้": "อากาศเมืองไทยทำให้อาหารเปียกบูดเร็วใน 2 ชม. ชามนี้ตรวจจับแก๊สและแบคทีเรียเพื่อเตือนเจ้าของ",
        "Logistics & Shipping": "ขนาดกลาง, วัสดุเซรามิก/สแตนเลส (ต้องแพ็คกันกระแทกดีๆ), น้ำหนัก ~500g",
        "Marketing Hook 2026": "รักเขา อย่าให้เขาปวดท้อง ชามอัจฉริยะที่บอกคุณได้ว่าอาหารยังสดใหม่สำหรับเขาไหม",
        "เหตุผลที่คู่แข่งน้อย": "สินค้า Pet Tech ส่วนใหญ่มีแค่เครื่องให้อาหารอัตโนมัติ การเน้นเรื่อง 'ความสด' (Food Safety) เป็น Niche ใหม่"
    },
    {
        "ID": "P05",
        "ชื่อสินค้า (Specific Product)": "Modular Magnetic Kinetic Desk Toy (Zen Edition)",
        "กลุ่มเป้าหมาย (Target Group)": "ผู้บริหาร, HR, เจ้าของธุรกิจ, Desk Setup Enthusiasts",
        "ต้นทุนต่างประเทศ (1688)": "80 - 180 บาท",
        "ราคาขายในไทย (Shopee/TikTok)": "650 - 990 บาท",
        "กำไรสุทธิ (โดยประมาณ)": "400% - 600%",
        "คำค้นหา (1688 Keywords)": "磁吸 减压 禅意 桌面摆件 (Magnetic Zen Desk Ornament)",
        "แหล่งที่มาแนะนำ": "1688 / Taobao (Creative Design Studios)",
        "Pain Point ที่แก้": "ความเครียดสะสมจากการทำงาน (Burnout) ต้องการเครื่องมือพักสายตาและฝึกสมาธิที่ดูหรูหราบนโต๊ะ",
        "Logistics & Shipping": "น้ำหนักปานกลาง (แม่เหล็ก), ชิ้นจิ๋ว, จัดการง่ายมาก",
        "Marketing Hook 2026": "มุมสงบ 3 นาทีบนโต๊ะทำงานของคุณ ศิลปะแม่เหล็กที่ช่วยรีเซ็ตสมองจากความล้า",
        "เหตุผลที่คู่แข่งน้อย": "ไม่ใช่สินค้ากระแสหลักที่ขายในสำเพ็ง ต้องเน้นทำคอนเทนต์ขายความสุนทรีย์และสมาธิ"
    }
]

# Create Excel with Formatting
output_path = r"C:\Host\03 Projects\GetMoney\Niche_Arbitrage_Full_Report_2026.xlsx"

# Use pandas to save, then openpyxl to format
df = pd.DataFrame(data)
with pd.ExcelWriter(output_path, engine='openpyxl') as writer:
    df.to_excel(writer, index=False, sheet_name='Niche_Report_2026')
    
    # Get the workbook and active sheet
    workbook = writer.book
    worksheet = writer.sheets['Niche_Report_2026']
    
    # --- Formatting Starts ---
    
    # 1. Header Styling
    header_fill = PatternFill(start_color="1F4E78", end_color="1F4E78", fill_type="solid")
    header_font = Font(color="FFFFFF", bold=True, size=12)
    
    for cell in worksheet["1:1"]:
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center", vertical="center")
    
    # 2. Column Widths (Manual Adjustments for readability)
    column_widths = {
        'A': 5, 'B': 35, 'C': 40, 'D': 20, 'E': 25, 'F': 20,
        'G': 30, 'H': 30, 'I': 50, 'J': 30, 'K': 50, 'L': 40
    }
    for col, width in column_widths.items():
        worksheet.column_dimensions[col].width = width
    
    # 3. Text Wrapping and Alignment for all data cells
    thin_border = Border(left=Side(style='thin'), right=Side(style='thin'), 
                         top=Side(style='thin'), bottom=Side(style='thin'))
    
    for row in worksheet.iter_rows(min_row=2):
        for cell in row:
            cell.alignment = Alignment(wrap_text=True, vertical="top")
            cell.border = thin_border
            
    # 4. Alternating Row Colors (Zebra Striping)
    zebra_fill = PatternFill(start_color="F2F2F2", end_color="F2F2F2", fill_type="solid")
    for row_idx in range(2, worksheet.max_row + 1):
        if row_idx % 2 == 0:
            for cell in worksheet[row_idx]:
                cell.fill = zebra_fill

    # 5. Freeze Header
    worksheet.freeze_panes = "A2"

print(f"REPORT GENERATED SUCCESSFULLY: {output_path}")
