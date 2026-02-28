import sys
# บังคับให้ Python แสดงผลภาษาไทยออกแบบ UTF-8
sys.stdout.reconfigure(encoding='utf-8')

from selenium import webdriver
# ... โค้ดส่วนอื่นๆ ...
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
import time
from selenium import webdriver

from selenium.webdriver.common.by import By

from selenium.webdriver.support.ui import WebDriverWait

from selenium.webdriver.support import expected_conditions as EC

#from webdriver_manager.chrome import ChromeDriverManager

import time

import pyautogui
# ตั้งค่าให้ Python วิ่งไปหา Chrome ที่เปิดรอไว้แล้ว (Port 9222)
opt = Options()
opt.add_experimental_option("debuggerAddress", "127.0.0.1:9222")

# เชื่อมต่อ Driver
driver = webdriver.Chrome(options=opt)

# ทดสอบ: สั่งให้มันไปหน้า Google Form ของคุณ (เปลี่ยน Link ข้างล่างนี้เป็น Form ของคุณนะ)
print("กำลังเชื่อมต่อ...")
driver.get("https://etc-th.com/login")

print("เชื่อมต่อสำเร็จ! ตอนนี้ Python ควบคุมหน้าจอนี้ได้แล้ว")

# ลองเช็ค Title ดูว่าใช่หน้าเว็บที่เราเปิดไหม
print("Page Title:", driver.title)

name_file = r"C:\Users\boony\Downloads\codebot click\nama.txt"
email_file = r"C:\Users\boony\Downloads\codebot click\Emaw.txt"

order = 1

with open(email_file, 'r', encoding='utf-8') as Loop:
    for dee in Loop:
        i = 0
        ii = 0
        print("=" * 52)  # เส้นคั่น
        print(f"| {'📌 ลำดับ':<14} | {order:<33} |")
        print("=" * 52)
        
        with open(name_file, 'r', encoding='utf-8') as name, \
             open(email_file, 'r', encoding='utf-8') as mail:
            for j in mail:
                i += 1
                if i == order:
                    email333 = j.strip()
                    break
            for jj in name:  
                ii += 1
                if ii == order:
                    name, lastname = jj.split()
                    break
                    
            print(f"| {'📧 เมลล์':<14} | {email333:<33} |")
            print(f"| {'👤 ชื่อ-นามสกุล':<15} | {name:<15} {lastname:<22} |")
            print("=" * 52)  # เส้นคั่น


            tle = int(0000000000)
            
            try:
                # รอให้มีปุ่มอย่างน้อย 1 ปุ่มก่อน แล้วคลิกปุ่มสุดท้าย
                WebDriverWait(driver, 10).until(
                    lambda d: d.find_elements(By.XPATH, '//a[@class="mt-4"]//button[@class="btn border-none w-full  text-[#E8DFDB] h-[48px] font-bold text-center bg-[#BD0707] rounded-[12px] hover:bg-[#ad3535]"]')
                )[-1].click()
                
            except Exception as e:
                print(f"❌ เกิดข้อผิดพลาด: {e}")
                
            WebDriverWait(driver, 10).until(
                lambda d: d.find_elements(By.XPATH, '//div[@class="flex flex-col gap-3.5"]//input[@class="border-[1px] text-[#35374E] text-sm rounded-lg w-full p-2.5 bg-[#DEDEDE]/25 placeholder:text-[#35374E] border-[#DEDEDE]"]')
            )[-1].send_keys(email333)
            
            # ✅ รอให้ Input ช่อง Password ปรากฏ แล้วใส่ Password
            WebDriverWait(driver, 10).until(
                lambda d: d.find_elements(By.XPATH, '//div[@class="flex flex-col gap-3.5"]//input[@class="border-[1px] border-[#DEDEDE] text-[#35374E] text-sm rounded-lg w-full p-2.5 bg-[#DEDEDE]/25 placeholder:text-[#35374E]"]')
            )[-1].send_keys("A1234567")
            
            # ✅ รอให้ Checkbox ปรากฏ แล้วคลิก
            WebDriverWait(driver, 10).until(
                lambda d: d.find_elements(By.XPATH, '//label[@class="cursor-pointer flex items-center gap-4 "]//input[@type="checkbox"][@class="checkbox checkbox-success-1 disabled:border-[#DEDEDE] disabled:border bg-white border-[#DEDEDE] checked:bg-[#35374E] checked:border-white"]')
            )[-1].click()
            
            # ✅ รอให้ปุ่ม "สร้างบัญชีใหม่" ปรากฏ แล้วคลิก
            WebDriverWait(driver, 10).until(
                lambda d: d.find_elements(By.XPATH, '//div[@class="mt-8"]')
            )[-1].click()
            
            time.sleep(1)
            
            WebDriverWait(driver, 20).until(
                EC.presence_of_element_located((By.TAG_NAME, "body"))
            )
            
            # คลิกที่พิกัด 1435, 705 สองครั้ง
            pyautogui.click(1435, 705)
            pyautogui.click(1435, 705)
            pyautogui.click(1435, 705)
            pyautogui.click(1435, 705)
            pyautogui.click(1435, 705)
            pyautogui.click(1435, 705)
            pyautogui.click(1435, 705)
            pyautogui.click(1435, 705)
            pyautogui.click(1435, 705)
            pyautogui.click(1435, 705)
            pyautogui.click(1435, 705)
            pyautogui.click(1435, 705)
            
            yomrub = WebDriverWait(driver, 20).until(
                EC.presence_of_all_elements_located((By.XPATH, '//div[@class="mt-4"]//div[@class="form-control"]//label[contains(@class, "cursor-pointer")]//input[@type="checkbox"]'))
            )
            if len(yomrub) >= 2:
                # รอให้ปุ่มคลิกได้ แล้วค่อยคลิก
                WebDriverWait(driver, 20).until(EC.element_to_be_clickable((By.XPATH, '//div[@class="mt-4"]//div[@class="form-control"]//label[contains(@class, "cursor-pointer")]//input[@type="checkbox"]')))
                
                # ใช้ JavaScript คลิกเผื่อกรณีปุ่มถูกบัง
                driver.execute_script("arguments[0].click();", yomrub[0])
                driver.execute_script("arguments[0].click();", yomrub[1])
                
            #กดติ๊กถูก 2 อัน
            
            dumnon = WebDriverWait(driver, 20).until(
                EC.element_to_be_clickable((By.XPATH, '//div[@class="mt-[50px] px-4 w-full"]//button'))
            )
            driver.execute_script("arguments[0].click();", dumnon)
            #กดติ๊กถูก 2 อัน และ กดดำเนินการต่อ
            
            time.sleep(0.25)
            
            maimee = WebDriverWait(driver, 20).until(
                EC.element_to_be_clickable((By.XPATH, '//div[@class="flex justify-center items-center "]//button'))
            )
            driver.execute_script("arguments[0].click();", maimee)
            #ไม่มีรหัสผู้แนะนำ
            
            time.sleep(2.5)
            
            email_input = driver.find_element(By.ID, "name")
            email_input.send_keys(name)
            
            email_input = driver.find_element(By.ID, "lastName")
            email_input.send_keys(lastname)
            
            email_input = driver.find_element(By.ID, "nickName")
            email_input.send_keys("ไอซ์")
            
            STUDENT = WebDriverWait(driver, 10).until(
                EC.element_to_be_clickable((By.XPATH, '//div[@class="flex flex-col gap-4 mt-4"]//label[@for="STUDENT"]'))
            )
            driver.execute_script("arguments[0].click();", STUDENT)
            
            for _ in range(10):
                email_input = driver.find_element(By.ID, "phoneInput")
                email_input.send_keys(0)
            
            maimee = WebDriverWait(driver, 20).until(
                EC.element_to_be_clickable((By.XPATH, '//div[@class="form-control"]//label[contains(@class, "cursor-pointer")]//input[@type="checkbox"]'))
            )
            driver.execute_script("arguments[0].click();", maimee)
            
            phak_buttons = WebDriverWait(driver, 20).until(
                EC.presence_of_all_elements_located((By.XPATH, "//div[contains(@class, 'mt-4')]//button[contains(@class, 'rounded-[12px]') and @aria-expanded='false']"))
            )
                 
            index_to_click = -2  # กำหนดให้คลิกปุ่มที่ต้องการ (เริ่มจาก 0)
            
            if len(phak_buttons) > index_to_click:
                button_to_click = phak_buttons[index_to_click]  # เลือกปุ่มตาม index
                driver.execute_script("arguments[0].scrollIntoView();", button_to_click)  # เลื่อนให้เห็นปุ่ม
                driver.execute_script("arguments[0].click();", button_to_click)  # คลิกปุ่ม
            else:
                print("❌ ไม่พบปุ่มที่ต้องการ")
            
            
            time.sleep(0.25)
            
            tawanork_buttons = WebDriverWait(driver, 20).until(
                EC.presence_of_all_elements_located((By.XPATH, "//button[contains(@class, 'p-3') and contains(@class, 'cursor-pointer') and contains(@class, 'hover:bg-[#373B6D]')]"))
            )
            
            index_to_click =  1 # ปรับเลขตามปุ่มที่ต้องการ (เริ่มจาก 0)
            
            if len(tawanork_buttons) > index_to_click:
                button_to_click = tawanork_buttons[index_to_click]
                driver.execute_script("arguments[0].scrollIntoView();", button_to_click)  # เลื่อนให้เห็นปุ่ม
                driver.execute_script("arguments[0].click();", button_to_click)  # คลิกปุ่ม
            
            time.sleep(0.5)
            
            jungwad_buttons = WebDriverWait(driver, 20).until(
                EC.presence_of_all_elements_located((By.XPATH, "//div[contains(@class, 'mt-4')]//button[contains(@class, 'rounded-[12px]') and @aria-expanded='false']"))
            )
            
            index_to_click = -1  # กำหนดให้คลิกปุ่มที่ต้องการ (เริ่มจาก 0)
            
            if len(phak_buttons) > index_to_click:
                button_to_click = phak_buttons[index_to_click]  # เลือกปุ่มตาม index
                driver.execute_script("arguments[0].scrollIntoView();", button_to_click)  # เลื่อนให้เห็นปุ่ม
                driver.execute_script("arguments[0].click();", button_to_click)  # คลิกปุ่
            
            
            time.sleep(0.25)
            
            tawatok_buttons = WebDriverWait(driver, 20).until(
                EC.presence_of_all_elements_located((By.XPATH, "//button[contains(@class, 'p-3') and contains(@class, 'cursor-pointer') and contains(@class, 'hover:bg-[#373B6D]')]"))
            )
            
            index_to_click = 3  # ปรับเลขตามปุ่มที่ต้องการ (เริ่มจาก 0)
            
            if len(tawatok_buttons) > index_to_click:
                button_to_click = tawatok_buttons[index_to_click]  # ใช้ตัวแปรที่ถูกต้อง
                driver.execute_script("arguments[0].scrollIntoView();", button_to_click)  # เลื่อนให้เห็นปุ่ม
                driver.execute_script("arguments[0].click();", button_to_click)  # คลิกปุ่ม

            
            time.sleep(0.25)
            
            buttons = driver.find_elements(By.XPATH, "//div[contains(@class, 'mt-[60px]')]//button")
            
            # เช็คว่าปุ่มมีอยู่ก่อน
            try:
                dumnon = WebDriverWait(driver, 20).until(
                    EC.presence_of_element_located((By.XPATH, "//div[contains(@class, 'mt-[60px]')]//button"))
                )
                
                # เลื่อนให้เห็นปุ่มก่อน
                driver.execute_script("arguments[0].scrollIntoView();", dumnon)
                
                # รอให้ปุ่มกดได้
                WebDriverWait(driver, 5).until(EC.element_to_be_clickable(dumnon))
                
                # ใช้ JavaScript คลิกเผื่อมี overlay บัง
                driver.execute_script("arguments[0].click();", dumnon)
            
            except Exception as e:
                print(f"❌ คลิกปุ่มไม่สำเร็จ: {e}")
            
            time.sleep(0.25)
            
            dumnon = WebDriverWait(driver, 20).until(
                EC.element_to_be_clickable((By.XPATH, '//div[@class="mt-[310px] px-4 w-full"]//button'))
            )
            driver.execute_script("arguments[0].click();", dumnon)
            
            time.sleep(2)
            
            old = driver.find_elements(By.XPATH, '//div[@class="mt-[160px]"]//button')
            old[1].click()
            
            time.sleep(2)
            
            #หลังจากนี้ขี้เกียจแก้ชื่อตัวแปรละ
            
            dumnon = WebDriverWait(driver, 20).until(
                EC.element_to_be_clickable((By.XPATH, '//div[@class="mt-[320px] px-4 w-full"]//button'))
            )
            driver.execute_script("arguments[0].click();", dumnon)
            
            time.sleep(0.25)
            
            old = WebDriverWait(driver, 20).until(
                EC.presence_of_all_elements_located((By.XPATH, '//div[@class="mt-8"]//button'))
            )
      
            old[0].click()
            
            old = WebDriverWait(driver, 20).until(
                EC.presence_of_all_elements_located((By.XPATH, '//div[@class="modal-action flex items-center"]//button'))
            )
      
            old[0].click()
            
            old = WebDriverWait(driver, 20).until(
                EC.presence_of_all_elements_located((By.XPATH, '//div[@class="mt-8"]//button'))
            )
    
            old[0].click()
            
            old = WebDriverWait(driver, 20).until(
                EC.presence_of_all_elements_located((By.XPATH, '//div[@class="px-6  my-6 fixed bottom-0 left-0 right-0"]//button'))
            )
        
            old[0].click()
            
            time.sleep(0.5)
            
            rianjop1 = WebDriverWait(driver, 30).until(
                EC.element_to_be_clickable((By.XPATH, '//div[@class="mt-6"]//button'))
            )
            driver.execute_script("arguments[0].click();", rianjop1)
            time.sleep(0.5)  # พักให้หน้าเว็บโหลด
            
            # ใช้ loop คลิกสลับระหว่าง <p> และ <p>
            for i in range(1, 6):  # มีทั้งหมด 5 คู่
                element1 = WebDriverWait(driver, 30).until(
                    EC.element_to_be_clickable((By.XPATH, '//div[@class="mt-6"]//p'))
                )
                driver.execute_script("arguments[0].click();", element1)
                time.sleep(0.3)
            
                element2 = WebDriverWait(driver, 30).until(
                    EC.element_to_be_clickable((By.XPATH, '//div[@class="mt-6"]//p'))
                )
                driver.execute_script("arguments[0].click();", element2)
                time.sleep(0.3)
            
            time.sleep(0.5)
            
            sob1 = WebDriverWait(driver, 20).until(
                EC.element_to_be_clickable((By.XPATH, '//div[@class="mt-6"]//p'))
            )
            driver.execute_script("arguments[0].click();", sob1)
            
            time.sleep(0.3)
            
            paisob1 = WebDriverWait(driver, 20).until(
                EC.element_to_be_clickable((By.XPATH, '//button[@class="swal2-confirm swal2-styled swal2-default-outline"]'))
            )
            driver.execute_script("arguments[0].click();", paisob1)
            
            time.sleep(0.5)
            
            dataEx = []
            for ex in range(0,30):
                t = str(driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"]//p')[ex].text)
                d,data = t.split('.')
                dataEx.append(data)
            
            for ex in range(0,30):
                match dataEx[ex]:
                    case ' คำว่า "Meta" ในการเล่นเกมอีสปอร์ตหมายถึงอะไร?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[0].click()
                    case ' เกมแรกที่ถือเป็นต้นกำเนิดของแนว FPS (First Person Shooter) คือเกมใด?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[1].click()
                    case ' ลักษณะใดที่เป็นเอกลักษณ์ของเกมประเภท Fighting Games?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[1].click()
                    case ' คำว่า "Streamer" ในวงการอีสปอร์ตหมายถึงอะไร?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[1].click()
                    case ' การแข่งขันอีสปอร์ตแบบออนไลน์มีลักษณะอย่างไร?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[2].click()
                    case ' ข้อใดต่อไปนี้เป็นตัวอย่างการแข่งขันอีสปอร์ตที่มีเงินรางวัลสูงสุดในโลก?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[0].click()
                    case ' ปัจจัยสำคัญที่ทำให้อีสปอร์ตเติบโตอย่างรวดเร็วในประเทศไทยคืออะไร?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[1].click()
                    case ' เทคโนโลยีคลาวด์คอมพิวติ้งมีบทบาทอย่างไรในอีสปอร์ต?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[2].click()
                    case ' การแข่งขัน "World Cyber Games" ครั้งแรกจัดขึ้นที่ประเทศใด?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[2].click()
                    case ' ประเภทเกมใดที่มักมีการแข่งขันในอีสปอร์ตมากที่สุด?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[0].click()
                    case ' หน้าที่หลักของผู้จัดการทีมอีสปอร์ตคืออะไร?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[2].click()
                    case ' เกมต่อสู้ที่มีมุมมองด้านข้างและตัวละครเคลื่อนไหวบนระนาบสองมิติเรียกว่าอะไร?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[1].click()
                    case ' นักกีฬาอีสปอร์ตต้องมีทักษะใดในการรับมือกับความกดดันจากการแข่งขัน?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[3].click()
                    case ' อีสปอร์ตช่วยพัฒนาทักษะด้านใดมากที่สุด?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[0].click()
                    case ' การแข่งขันอีสปอร์ตที่จัดโดยสหพันธ์อีสปอร์ตนานาชาติ (IESF) เรียกว่าอะไร?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[0].click()
                    case ' เทคโนโลยีฮาร์ดแวร์ที่สำคัญต่อการเล่นอีสปอร์ตระดับมืออาชีพมีอะไรบ้าง?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[0].click()
                    case ' คำว่า "อีสปอร์ต" หมายถึงอะไร?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[1].click()
                    case ' สหพันธ์กีฬาอิเล็กทรอนิกส์แห่งเอเชีย (AESF) ก่อตั้งขึ้นเพื่อดำเนินการเรื่องใด?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[0].click()
                    case ' ซอฟต์แวร์ที่สำคัญในการเล่นเกมอีสปอร์ตประกอบด้วยอะไรบ้าง?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[1].click()
                    case ' การแข่งขัน "Red Annihilation" เป็นการแข่งขันเกมใด?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[2].click()
                    case ' วัตถุประสงค์หลักของสมาคมกีฬาอีสปอร์ตแห่งประเทศไทยคืออะไร?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[1].click()
                    case ' แพลตฟอร์มใดที่ใช้ในการสตรีมการเล่นเกมอีสปอร์ตอย่างแพร่หลาย?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[2].click()
                    case ' หน้าที่หลักของนักพากย์การแข่งขันอีสปอร์ตคืออะไร?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[0].click()
                    case ' อุปกรณ์เสริมใดมีผลต่อประสิทธิภาพของผู้เล่นอีสปอร์ตมากที่สุด?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[1].click()
                    case ' เกมแข่งรถแบบใดที่มีความเน้นไปที่การเล่นที่รวดเร็วและสนุกสนานมากกว่าความสมจริง?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[2].click()
                    case ' นักวิเคราะห์อีสปอร์ตใช้ข้อมูลจากแหล่งใดในการวิเคราะห์เกม?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[1].click()
                    case ' เกมประเภทไหนที่ผู้เล่นแข่งขันกันเพื่อเป็นผู้รอดชีวิตคนสุดท้ายในสนามจำกัด?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[1].click()
                    case ' อีสปอร์ต (Esports) ย่อมาจากอะไร?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[1].click()
                    case ' สิ่งใดต่อไปนี้ไม่ใช่หน้าที่ของนักจิตวิทยาอีสปอร์ต?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[2].click()
                    case ' เกมแนวไหนที่ได้รับความนิยมในอีสปอร์ตมากที่สุด?':
                        driver.find_elements(By.XPATH,f'//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//div[@class="mb-6 rounded-xl p-6 bg-[#1A1C3A]"][{ex+1}]//label[@class="block mt-4"]')[2].click()
                        
            WebDriverWait(driver, 10).until(
                    EC.element_to_be_clickable((By.XPATH, '//div[@id="root"]//div[@class="bg-[#292D5E] h-full px-6 text-[#E8DFDB]"]//button[@class="h-[48px] w-full rounded-xl font-bold my-8 bg-[#E8DFDB] text-[#35374E]"]'))
                ).click()
                 # ส่งคำตอบ
                        
            WebDriverWait(driver, 10).until(
                    EC.element_to_be_clickable((By.XPATH, '//div[@class="h-16 flex items-center justify-between px-4"]//div[@class="drawer-content"]//label[@class="w-[32px] h-[32px] bg-[#BD0707] rounded-md swap swap-rotate"]'))
                ).click()
                 # 3 ขีด
                        
            WebDriverWait(driver, 10).until(
                    EC.element_to_be_clickable((By.XPATH, '//div[@class="drawer-side z-20"]//div[@class="my-4"]//button[@class="w-full h-[48px] bg-[#BD0707] rounded-md"]'))
                ).click()
                 # Logout
                    
            order += 1