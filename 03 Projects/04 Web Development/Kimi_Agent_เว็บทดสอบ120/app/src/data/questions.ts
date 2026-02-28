export interface Question {
  id: number;
  category: string;
  question: string;
  code?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const questions: Question[] = [
  // ==================== PROGRAMMING FUNDAMENTALS (Python) - 30 ข้อ ====================
  {
    id: 1,
    category: "Programming Fundamentals (Python)",
    question: "ใน Python ตัวแปรประเภทใดที่ใช้เก็บค่าจริง/เท็จ?",
    options: ["int", "float", "str", "bool"],
    correctAnswer: 3,
    explanation: "bool (boolean) เป็นชนิดข้อมูลที่ใช้เก็บค่าความจริง มีเพียง 2 ค่า คือ True และ False"
  },
  {
    id: 2,
    category: "Programming Fundamentals (Python)",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร?",
    code: "x = 5 // 2\nprint(x)",
    options: ["2.5", "2", "3", "2.0"],
    correctAnswer: 1,
    explanation: "// เป็น operator สำหรับการหารแบบปัดเศษทิ้ง (floor division) 5 // 2 = 2"
  },
  {
    id: 3,
    category: "Programming Fundamentals (Python)",
    question: "ฟังก์ชันใดที่ใช้รับข้อมูลจากผู้ใช้ผ่านคีย์บอร์ด?",
    options: ["print()", "input()", "scanf()", "read()"],
    correctAnswer: 1,
    explanation: "input() เป็นฟังก์ชัน built-in ของ Python สำหรับรับข้อมูลจากผู้ใช้ คืนค่าเป็น string"
  },
  {
    id: 4,
    category: "Programming Fundamentals (Python)",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร?",
    code: "print(2 ** 3)",
    options: ["6", "8", "9", "5"],
    correctAnswer: 1,
    explanation: "** เป็น operator ยกกำลัง 2 ** 3 = 2³ = 8"
  },
  {
    id: 5,
    category: "Programming Fundamentals (Python)",
    question: "คำสั่งใดที่ใช้สร้างฟังก์ชันใน Python?",
    options: ["function", "def", "func", "define"],
    correctAnswer: 1,
    explanation: "def เป็นคำสั่งที่ใช้ประกาศฟังก์ชันใน Python เช่น def my_function():"
  },
  {
    id: 6,
    category: "Programming Fundamentals (Python)",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร?",
    code: "my_list = [1, 2, 3]\nprint(len(my_list))",
    options: ["2", "3", "4", "6"],
    correctAnswer: 1,
    explanation: "len() เป็นฟังก์ชันที่คืนค่าจำนวนสมาชิกใน list ซึ่งมี 3 ตัว"
  },
  {
    id: 7,
    category: "Programming Fundamentals (Python)",
    question: "ใน Python, list สามารถเก็บข้อมูลต่างชนิดกันได้หรือไม่?",
    options: ["ได้", "ไม่ได้", "ได้เฉพาะตัวเลข", "ได้เฉพาะ string"],
    correctAnswer: 0,
    explanation: "Python list เป็น dynamic array ที่สามารถเก็บข้อมูลหลายชนิดใน list เดียวกันได้ เช่น [1, 'hello', 3.14, True]"
  },
  {
    id: 8,
    category: "Programming Fundamentals (Python)",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร?",
    code: "for i in range(3):\n    print(i, end=' ')",
    options: ["0 1 2", "1 2 3", "0 1 2 3", "1 2"],
    correctAnswer: 0,
    explanation: "range(3) สร้างลำดับเลข 0, 1, 2 (เริ่มจาก 0 ถึง ก่อน 3)"
  },
  {
    id: 9,
    category: "Programming Fundamentals (Python)",
    question: "คำสั่งใดที่ใช้ออกจาก loop ทันที?",
    options: ["continue", "break", "exit", "return"],
    correctAnswer: 1,
    explanation: "break ใช้หยุดการทำงานของ loop ทันที และโปรแกรมจะทำงานต่อที่คำสั่งถัดไปหลัง loop"
  },
  {
    id: 10,
    category: "Programming Fundamentals (Python)",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร?",
    code: "x = '10'\ny = '20'\nprint(x + y)",
    options: ["30", "1020", "10 20", "Error"],
    correctAnswer: 1,
    explanation: "เมื่อใช้ + กับ string จะเป็นการต่อ string (concatenation) '10' + '20' = '1020'"
  },
  {
    id: 11,
    category: "Programming Fundamentals (Python)",
    question: "ฟังก์ชันใดที่ใช้แปลง string เป็นตัวเลขจำนวนเต็ม?",
    options: ["str()", "int()", "float()", "char()"],
    correctAnswer: 1,
    explanation: "int() แปลงค่าเป็น integer เช่น int('10') = 10"
  },
  {
    id: 12,
    category: "Programming Fundamentals (Python)",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร?",
    code: "def greet(name='World'):\n    return f'Hello, {name}!'\n\nprint(greet())",
    options: ["Hello, !", "Hello, World!", "Hello, name!", "Error"],
    correctAnswer: 1,
    explanation: "name='World' เป็น default parameter ถ้าไม่ส่งค่า name จะใช้ค่า default เป็น 'World'"
  },
  {
    id: 13,
    category: "Programming Fundamentals (Python)",
    question: "คำสั่งใดที่ใข้ข้ามไปยังรอบถัดไปของ loop?",
    options: ["break", "continue", "pass", "skip"],
    correctAnswer: 1,
    explanation: "continue ใช้ข้ามคำสั่งที่เหลือในรอบปัจจุบัน และไปเริ่มรอบถัดไปทันที"
  },
  {
    id: 14,
    category: "Programming Fundamentals (Python)",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร?",
    code: "my_dict = {'a': 1, 'b': 2}\nprint(my_dict.get('c', 0))",
    options: ["None", "0", "Error", "'c'"],
    correctAnswer: 1,
    explanation: "dict.get(key, default) คืนค่า default ถ้า key ไม่มีอยู่ใน dictionary"
  },
  {
    id: 15,
    category: "Programming Fundamentals (Python)",
    question: "วิธีการเปิดไฟล์เพื่ออ่านใน Python ที่ถูกต้องคือ?",
    options: ["open('file.txt', 'w')", "open('file.txt', 'r')", "open('file.txt', 'a')", "open('file.txt', 'x')"],
    correctAnswer: 1,
    explanation: "โหมด 'r' (read) ใช้สำหรับอ่านไฟล์ 'w'=write, 'a'=append, 'x'=create"
  },
  {
    id: 16,
    category: "Programming Fundamentals (Python)",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร?",
    code: "try:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    x = 'Error'\nprint(x)",
    options: ["0", "1", "Error", "Infinity"],
    correctAnswer: 2,
    explanation: "เมื่อเกิด ZeroDivisionError จะเข้า except block และกำหนด x = 'Error'"
  },
  {
    id: 17,
    category: "Programming Fundamentals (Python)",
    question: "list slicing [1:4] จะได้สมาชิกตั้งแต่ index ใดถึงใด?",
    options: ["1 ถึง 4", "1 ถึง 3", "0 ถึง 4", "0 ถึง 3"],
    correctAnswer: 1,
    explanation: "list[start:end] ได้สมาชิกตั้งแต่ start ถึง end-1 [1:4] = index 1, 2, 3"
  },
  {
    id: 18,
    category: "Programming Fundamentals (Python)",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร?",
    code: "numbers = [1, 2, 3, 4, 5]\nevens = [n for n in numbers if n % 2 == 0]\nprint(evens)",
    options: ["[1, 3, 5]", "[2, 4]", "[1, 2, 3, 4, 5]", "[]"],
    correctAnswer: 1,
    explanation: "List comprehension นี้กรองเฉพาะเลขคู่ (n % 2 == 0) จาก list ได้ [2, 4]"
  },
  {
    id: 19,
    category: "Programming Fundamentals (Python)",
    question: "คำสั่ง with ใช้ทำอะไรเมื่อทำงานกับไฟล์?",
    options: ["เปิดไฟล์แบบ synchronous", "เปิดไฟล์และปิดอัตโนมัติ", "ล็อกไฟล์", "คัดลอกไฟล์"],
    correctAnswer: 1,
    explanation: "with statement สร้าง context manager ที่จะปิดไฟล์อัตโนมัติเมื่อจบ block แม้เกิด error"
  },
  {
    id: 20,
    category: "Programming Fundamentals (Python)",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร?",
    code: "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(4))",
    options: ["4", "12", "24", "120"],
    correctAnswer: 2,
    explanation: "ฟังก์ชัน recursive คำนวณ factorial 4! = 4 × 3 × 2 × 1 = 24"
  },
  {
    id: 21,
    category: "Programming Fundamentals (Python)",
    question: "ชนิดข้อมูลใดใน Python ที่เปลี่ยนแปลงค่าไม่ได้ (immutable)?",
    options: ["list", "dict", "tuple", "set"],
    correctAnswer: 2,
    explanation: "tuple เป็น immutable type ไม่สามารถแก้ไขค่าหลังสร้างได้ ต่างจาก list, dict, set ที่เป็น mutable"
  },
  {
    id: 22,
    category: "Programming Fundamentals (Python)",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร?",
    code: "a = [1, 2, 3]\nb = a\nb[0] = 10\nprint(a[0])",
    options: ["1", "10", "Error", "None"],
    correctAnswer: 1,
    explanation: "b = a เป็นการ assign reference เดียวกัน ดังนั้นการแก้ไข b จะกระทบ a ด้วย"
  },
  {
    id: 23,
    category: "Programming Fundamentals (Python)",
    question: "ฟังก์ชัน enumerate() ใช้ทำอะไร?",
    options: ["นับจำนวน element", "สร้าง index และ value คู่กัน", "เรียงลำดับ list", "กรองข้อมูล"],
    correctAnswer: 1,
    explanation: "enumerate() คืนค่า tuple ของ (index, value) สำหรับแต่ละ element ใน iterable"
  },
  {
    id: 24,
    category: "Programming Fundamentals (Python)",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร?",
    code: "x = True\ny = False\nprint(x and y or not y)",
    options: ["True", "False", "None", "Error"],
    correctAnswer: 0,
    explanation: "x and y = False, not y = True, False or True = True"
  },
  {
    id: 25,
    category: "Programming Fundamentals (Python)",
    question: "คำสั่งใดที่ใช้นำเข้าโมดูลใน Python?",
    options: ["include", "import", "using", "require"],
    correctAnswer: 1,
    explanation: "import เป็นคำสั่งใช้นำเข้าโมดูล เช่น import math, import numpy as np"
  },
  {
    id: 26,
    category: "Programming Fundamentals (Python)",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร?",
    code: "s = 'Python'\nprint(s[-1])",
    options: ["P", "n", "o", "Error"],
    correctAnswer: 1,
    explanation: "index ติดลบนับจากท้ายสตริง -1 คือตัวสุดท้าย 'n'"
  },
  {
    id: 27,
    category: "Programming Fundamentals (Python)",
    question: "method ใดที่ใช้เพิ่ม element ไปที่ท้าย list?",
    options: ["add()", "append()", "insert()", "extend()"],
    correctAnswer: 1,
    explanation: "append() เพิ่ม element ตัวเดียวที่ท้าย list add() ใช้กับ set, insert() แทรกที่ตำแหน่งใดก็ได้"
  },
  {
    id: 28,
    category: "Programming Fundamentals (Python)",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร?",
    code: "data = {'name': 'Alice', 'age': 25}\nprint(list(data.keys()))",
    options: ["['name', 'age']", "['Alice', 25]", "[('name', 'Alice'), ('age', 25)]", "Error"],
    correctAnswer: 0,
    explanation: "dict.keys() คืนค่า keys ทั้งหมดใน dictionary ซึ่งเป็น 'name' และ 'age'"
  },
  {
    id: 29,
    category: "Programming Fundamentals (Python)",
    question: "คำสั่งใดที่ใช้ตรวจสอบชนิดข้อมูลของตัวแปร?",
    options: ["typeof()", "type()", "dtype()", "class()"],
    correctAnswer: 1,
    explanation: "type() เป็นฟังก์ชัน built-in ที่คืนค่าชนิดข้อมูลของ object"
  },
  {
    id: 30,
    category: "Programming Fundamentals (Python)",
    question: "ผลลัพธ์ของโค้ดต่อไปนี้คืออะไร?",
    code: "with open('test.txt', 'w') as f:\n    f.write('Hello')\n\nwith open('test.txt', 'r') as f:\n    print(f.read())",
    options: ["Hello", "'Hello'", "Error", "None"],
    correctAnswer: 0,
    explanation: "เขียน 'Hello' ลงไฟล์แล้วอ่านกลับมา ได้ผลลัพธ์เป็น 'Hello'"
  },

  // ==================== COMMAND LINE (Linux/Unix) - 30 ข้อ ====================
  {
    id: 31,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่งใดที่ใช้แสดง directory ปัจจุบัน?",
    options: ["ls", "cd", "pwd", "dir"],
    correctAnswer: 2,
    explanation: "pwd (print working directory) แสดง path ของ directory ที่กำลังทำงานอยู่"
  },
  {
    id: 32,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง ls -la ทำอะไร?",
    options: ["แสดงเฉพาะไฟล์ที่ซ่อน", "แสดงไฟล์ทั้งหมดแบบละเอียด", "ลบไฟล์ทั้งหมด", "คัดลอกไฟล์"],
    correctAnswer: 1,
    explanation: "-l แสดงแบบ long format (รายละเอียด), -a แสดงไฟล์ซ่อน (hidden files) รวม . และ .."
  },
  {
    id: 33,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่งใดที่ใช้สร้าง directory ใหม่?",
    options: ["mkdir", "rmdir", "touch", "create"],
    correctAnswer: 0,
    explanation: "mkdir (make directory) ใช้สร้าง directory ใหม่"
  },
  {
    id: 34,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่งใดที่ใช้คัดลอกไฟล์?",
    options: ["mv", "cp", "rm", "copy"],
    correctAnswer: 1,
    explanation: "cp (copy) ใช้คัดลอกไฟล์หรือ directory"
  },
  {
    id: 35,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่งใดที่ใช้ย้ายหรือเปลี่ยนชื่อไฟล์?",
    options: ["cp", "mv", "rm", "rename"],
    correctAnswer: 1,
    explanation: "mv (move) ใช้ย้ายไฟล์หรือเปลี่ยนชื่อไฟล์"
  },
  {
    id: 36,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง rm -rf directory/ ทำอะไร?",
    options: ["ลบไฟล์ทั้งหมด", "ลบ directory แบบ recursive และ force", "คัดลอก directory", "ย้าย directory"],
    correctAnswer: 1,
    explanation: "-r = recursive (ลบทั้ง directory และ contents), -f = force (ไม่ถามยืนยัน)"
  },
  {
    id: 37,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่งใดที่ใช้แสดงเนื้อหาของไฟล์ทั้งหมด?",
    options: ["less", "cat", "head", "tail"],
    correctAnswer: 1,
    explanation: "cat (concatenate) แสดงเนื้อหาทั้งหมดของไฟล์ออกมาทีเดียว"
  },
  {
    id: 38,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่งใดที่ใช้แสดงบรรทัดแรก 10 บรรทัดของไฟล์?",
    options: ["tail", "head", "cat", "first"],
    correctAnswer: 1,
    explanation: "head แสดงบรรทัดแรกของไฟล์ (default 10 บรรทัด)"
  },
  {
    id: 39,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่งใดที่ใช้แสดงบรรทัดสุดท้าย 10 บรรทัดของไฟล์?",
    options: ["head", "tail", "last", "end"],
    correctAnswer: 1,
    explanation: "tail แสดงบรรทัดท้ายของไฟล์ (default 10 บรรทัด) tail -f ใช้ติดตามไฟล์แบบ real-time"
  },
  {
    id: 40,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง grep 'error' log.txt ทำอะไร?",
    options: ["แสดงบรรทัดที่มีคำว่า 'error'", "ลบคำว่า 'error'", "นับจำนวน 'error'", "แทนที่ 'error'"],
    correctAnswer: 0,
    explanation: "grep ค้นหา pattern ในไฟล์ และแสดงบรรทัดที่ตรงกับ pattern"
  },
  {
    id: 41,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่งใดที่ใช้เรียงลำดับบรรทัดในไฟล์?",
    options: ["order", "sort", "arrange", "rank"],
    correctAnswer: 1,
    explanation: "sort เรียงลำดับบรรทัดตามตัวอักษร (alphabetically)"
  },
  {
    id: 42,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง uniq ใช้ทำอะไร?",
    options: ["นับจำนวนบรรทัด", "กรองบรรทัดที่ซ้ำกัน", "หาค่าต่าง", "เรียงลำดับ"],
    correctAnswer: 1,
    explanation: "uniq กรองหรือรายงานบรรทัดที่ซ้ำกัน (ต้อง sort ก่อนใช้ uniq)"
  },
  {
    id: 43,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง wc -l file.txt ทำอะไร?",
    options: ["นับจำนวนคำ", "นับจำนวนบรรทัด", "นับจำนวนตัวอักษร", "นับจำนวนไฟล์"],
    correctAnswer: 1,
    explanation: "wc (word count) -l นับจำนวนบรรทัด (lines)"
  },
  {
    id: 44,
    category: "Command Line (Linux/Unix)",
    question: "สัญลักษณ์ | (pipe) ใช้ทำอะไร?",
    options: ["รวมคำสั่ง", "ส่ง output ของคำสั่งก่อนหน้าเป็น input ของคำสั่งถัดไป", "สร้างไฟล์", "ลบไฟล์"],
    correctAnswer: 1,
    explanation: "pipe (|) ใช้เชื่อมต่อคำสั่ง โดยส่ง stdout ของคำสั่งซ้ายไปเป็น stdin ของคำสั่งขวา"
  },
  {
    id: 45,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง ls > files.txt ทำอะไร?",
    options: ["แสดงรายการไฟล์", "บันทึก output ลงไฟล์ files.txt (overwrite)", "เพิ่ม output ต่อท้ายไฟล์", "ลบไฟล์"],
    correctAnswer: 1,
    explanation: "> เป็น redirection ที่บันทึก output ทับไฟล์เดิม (overwrite)"
  },
  {
    id: 46,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง echo 'test' >> log.txt ทำอะไร?",
    options: ["เขียนทับไฟล์", "เพิ่มข้อความต่อท้ายไฟล์ (append)", "ลบไฟล์", "แสดงผลหน้าจอ"],
    correctAnswer: 1,
    explanation: ">> เป็น redirection แบบ append เพิ่มข้อความต่อท้ายไฟล์เดิม"
  },
  {
    id: 47,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง sort < data.txt ทำอะไร?",
    options: ["เรียงลำดับไฟล์ data.txt", "รับ input จาก data.txt แล้วเรียงลำดับ", "บันทึก output ลง data.txt", "ลบ data.txt"],
    correctAnswer: 1,
    explanation: "< เป็น input redirection อ่านข้อมูลจากไฟล์มาเป็น stdin"
  },
  {
    id: 48,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง command 2> error.log ทำอะไร?",
    options: ["รัน command 2 ครั้ง", "redirect stderr ไปยัง error.log", "redirect stdout ไปยัง error.log", "ลบ error.log"],
    correctAnswer: 1,
    explanation: "2> เป็นการ redirect stderr (file descriptor 2) ไปยังไฟล์"
  },
  {
    id: 49,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง tee ใช้ทำอะไร?",
    options: ["อ่านไฟล์", "แสดงผลบนหน้าจอและบันทึกลงไฟล์พร้อมกัน", "ลบไฟล์", "คัดลอกไฟล์"],
    correctAnswer: 1,
    explanation: "tee อ่านจาก stdin และเขียนไปยัง stdout และไฟล์พร้อมกัน"
  },
  {
    id: 50,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่งใดที่ใช้เปลี่ยน directory ไปยัง home directory?",
    options: ["cd ~", "cd /", "cd ..", "cd home"],
    correctAnswer: 0,
    explanation: "cd ~ หรือ cd อย่างเดียว จะเปลี่ยนไปยัง home directory ของ user"
  },
  {
    id: 51,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง cd .. ทำอะไร?",
    options: ["ไปยัง root directory", "ไปยัง parent directory", "ไปยัง home directory", "ไปยัง directory ก่อนหน้าใน history"],
    correctAnswer: 1,
    explanation: ".. แทน parent directory (directory ระดับบน) . แทน current directory"
  },
  {
    id: 52,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง touch newfile.txt ทำอะไร?",
    options: ["แก้ไขไฟล์", "สร้างไฟล์เปล่าหรืออัปเดต timestamp", "ลบไฟล์", "อ่านไฟล์"],
    correctAnswer: 1,
    explanation: "touch สร้างไฟล์เปล่าถ้ายังไม่มี หรืออัปเดต timestamp ถ้ามีอยู่แล้ว"
  },
  {
    id: 53,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง less file.txt ต่างจาก cat อย่างไร?",
    options: ["แสดงผลเร็วกว่า", "แสดงผลแบบ interactive ที่เลื่อนดูได้", "ใช้น้อยทรัพยากรกว่า", "แสดงผลน้อยกว่า"],
    correctAnswer: 1,
    explanation: "less เป็น pager ที่แสดงผลทีละหน้า สามารถเลื่อนขึ้นลงได้ ไม่โหลดไฟล์ทั้งหมดลงหน่วยความจำ"
  },
  {
    id: 54,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง grep -i 'test' file.txt ทำอะไร?",
    options: ["ค้นหาโดยไม่สนใจตัวพิมพ์เล็ก/ใหญ่", "ค้นหาเฉพาะตัวพิมพ์เล็ก", "ค้นหาเฉพาะตัวพิมพ์ใหญ่", "ค้นหาตัวเลข"],
    correctAnswer: 0,
    explanation: "-i (ignore case) ค้นหาโดยไม่สนใจว่าตัวพิมพ์เล็กหรือใหญ่"
  },
  {
    id: 55,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง grep -n 'pattern' file.txt ทำอะไร?",
    options: ["นับจำนวนที่พบ", "แสดงหมายเลขบรรทัดพร้อมผลลัพธ์", "แสดงเฉพาะชื่อไฟล์", "กลับด้านผลลัพธ์"],
    correctAnswer: 1,
    explanation: "-n (line number) แสดงหมายเลขบรรทัดควบคู่กับผลลัพธ์"
  },
  {
    id: 56,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง sort -r file.txt ทำอะไร?",
    options: ["เรียงแบบสุ่ม", "เรียงย้อนกลับ (reverse)", "เรียงตามขนาด", "เรียงตามวันที่"],
    correctAnswer: 1,
    explanation: "-r (reverse) เรียงลำดับจากมากไปน้อย หรือ Z ถึง A"
  },
  {
    id: 57,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง uniq -c ทำอะไร?",
    options: ["นับจำนวนบรรทัดที่ซ้ำ", "แสดงเฉพาะบรรทัดที่ไม่ซ้ำ", "ลบบรรทัดที่ซ้ำ", "นับจำนวนคำ"],
    correctAnswer: 0,
    explanation: "uniq -c นับและแสดงจำนวนครั้งที่แต่ละบรรทัดปรากฏ"
  },
  {
    id: 58,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง head -n 5 file.txt ทำอะไร?",
    options: ["แสดงบรรทัดที่ 5", "แสดง 5 บรรทัดแรก", "แสดงตั้งแต่บรรทัด 5 ถึงท้าย", "ข้าม 5 บรรทัดแรก"],
    correctAnswer: 1,
    explanation: "-n 5 ระบุจำนวนบรรทัดที่จะแสดง (5 บรรทัดแรก)"
  },
  {
    id: 59,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่ง tail -f /var/log/syslog ใช้ทำอะไร?",
    options: ["แสดง 10 บรรทัดสุดท้าย", "ติดตามไฟล์แบบ real-time", "แสดงบรรทัดแรก", "ลบไฟล์"],
    correctAnswer: 1,
    explanation: "-f (follow) ติดตามไฟล์แบบ real-time แสดงข้อมูลใหม่ทันทีที่เพิ่มเข้ามา"
  },
  {
    id: 60,
    category: "Command Line (Linux/Unix)",
    question: "คำสั่งใดที่ใช้แสดงสิทธิ์การเข้าถึงไฟล์แบบละเอียด?",
    options: ["ls -l", "ls -a", "ls -h", "ls -r"],
    correctAnswer: 0,
    explanation: "ls -l แสดงรายละเอียดเช่น permissions, owner, size, modified date"
  },

  // ==================== GIT BASICS - 25 ข้อ ====================
  {
    id: 61,
    category: "Git Basics",
    question: "คำสั่งใดที่ใช้ตรวจสอบสถานะของไฟล์ใน working directory?",
    options: ["git log", "git status", "git check", "git info"],
    correctAnswer: 1,
    explanation: "git status แสดงสถานะของไฟล์ว่าอยู่ใน staged, modified หรือ untracked"
  },
  {
    id: 62,
    category: "Git Basics",
    question: "คำสั่งใดที่ใช้เพิ่มไฟล์เข้าสู่ staging area?",
    options: ["git commit", "git add", "git push", "git stage"],
    correctAnswer: 1,
    explanation: "git add <file> เพิ่มไฟล์เข้า staging area เพื่อเตรียม commit"
  },
  {
    id: 63,
    category: "Git Basics",
    question: "คำสั่งใดที่ใช้บันทึกการเปลี่ยนแปลงลง repository?",
    options: ["git save", "git commit", "git push", "git store"],
    correctAnswer: 1,
    explanation: "git commit -m 'message' บันทึกการเปลี่ยนแปลงจาก staging area ลง local repository"
  },
  {
    id: 64,
    category: "Git Basics",
    question: "คำสั่ง git log ทำอะไร?",
    options: ["แสดงประวัติ commit", "แสดงสถานะไฟล์", "แสดง branch", "แสดง remote"],
    correctAnswer: 0,
    explanation: "git log แสดงประวัติการ commit ทั้งหมดพร้อม hash, author, date, message"
  },
  {
    id: 65,
    category: "Git Basics",
    question: "คำสั่งใดที่ใช้แสดงความแตกต่างระหว่าง working directory กับ staged?",
    options: ["git diff", "git compare", "git changes", "git show"],
    correctAnswer: 0,
    explanation: "git diff แสดงความแตกต่างระหว่างไฟล์ใน working directory กับ staged area"
  },
  {
    id: 66,
    category: "Git Basics",
    question: "คำสั่งใดที่ใช้ดาวน์โหลด repository จาก remote?",
    options: ["git download", "git clone", "git copy", "git fetch"],
    correctAnswer: 1,
    explanation: "git clone <url> ดาวน์โหลดสำเนา repository ทั้งหมดจาก remote"
  },
  {
    id: 67,
    category: "Git Basics",
    question: "คำสั่ง git pull ทำอะไร?",
    options: ["ดึงการเปลี่ยนแปลงจาก remote และ merge", "ส่งการเปลี่ยนแปลงไป remote", "ดาวน์โหลด repository", "สร้าง branch ใหม่"],
    correctAnswer: 0,
    explanation: "git pull = git fetch + git merge ดึงการเปลี่ยนแปลงและรวมเข้า current branch"
  },
  {
    id: 68,
    category: "Git Basics",
    question: "คำสั่ง git push ทำอะไร?",
    options: ["ดึงการเปลี่ยนแปลงจาก remote", "ส่งการเปลี่ยนแปลงไปยัง remote", "สร้าง branch", "ลบ branch"],
    correctAnswer: 1,
    explanation: "git push ส่ง commit จาก local repository ไปยัง remote repository"
  },
  {
    id: 69,
    category: "Git Basics",
    question: "คำสั่งใดที่ใช้สร้าง branch ใหม่?",
    options: ["git create-branch", "git branch <name>", "git new-branch", "git make-branch"],
    correctAnswer: 1,
    explanation: "git branch <name> สร้าง branch ใหม่แต่ยังไม่ switch ไป"
  },
  {
    id: 70,
    category: "Git Basics",
    question: "คำสั่งใดที่ใช้สลับไปยัง branch อื่น?",
    options: ["git switch <name>", "git change <name>", "git goto <name>", "git move <name>"],
    correctAnswer: 0,
    explanation: "git switch <branch> หรือ git checkout <branch> ใช้สลับไปยัง branch ที่ระบุ"
  },
  {
    id: 71,
    category: "Git Basics",
    question: "คำสั่ง git checkout -b feature ทำอะไร?",
    options: ["สร้าง branch ใหม่ชื่อ feature", "สร้างและสลับไปยัง branch feature", "ลบ branch feature", "รวม branch feature"],
    correctAnswer: 1,
    explanation: "-b สร้าง branch ใหม่และ switch ไปยัง branch นั้นทันที"
  },
  {
    id: 72,
    category: "Git Basics",
    question: "คำสั่ง git merge develop ทำอะไร?",
    options: ["สร้าง branch develop", "รวม branch develop เข้า current branch", "ลบ branch develop", "สลับไป develop"],
    correctAnswer: 1,
    explanation: "git merge รวมการเปลี่ยนแปลงจาก branch ที่ระบุเข้ามายัง current branch"
  },
  {
    id: 73,
    category: "Git Basics",
    question: "ไฟล์ .gitignore ใช้ทำอะไร?",
    options: ["เก็บ log", "ระบุไฟล์ที่ Git ไม่ต้องติดตาม", "เก็บ config", "เก็บ password"],
    correctAnswer: 1,
    explanation: ".gitignore เป็นไฟล์ที่ระบุ pattern ของไฟล์ที่ Git ควรข้าม (ไม่ติดตาม)"
  },
  {
    id: 74,
    category: "Git Basics",
    question: "คำสั่ง git add . ทำอะไร?",
    options: ["เพิ่มไฟล์ปัจจุบัน", "เพิ่มทุกไฟล์ที่เปลี่ยนแปลง", "เพิ่มไฟล์แรก", "ลบไฟล์"],
    correctAnswer: 1,
    explanation: ". หมายถึง current directory git add . เพิ่มทุกไฟล์ที่เปลี่ยนแปลงใน directory ปัจจุบัน"
  },
  {
    id: 75,
    category: "Git Basics",
    question: "คำสั่ง git diff --staged ทำอะไร?",
    options: ["แสดงความแตกต่างระหว่าง staged กับ last commit", "แสดงความแตกต่างใน working directory", "แสดง staged files", "ยกเลิก staged"],
    correctAnswer: 0,
    explanation: "--staged หรือ --cached แสดงความแตกต่างระหว่าง staged area กับ last commit"
  },
  {
    id: 76,
    category: "Git Basics",
    question: "คำสั่ง git commit -am 'msg' ทำอะไร?",
    options: ["add และ commit ทุกไฟล์", "add และ commit ไฟล์ที่ modified อยู่แล้ว", "แสดง log", "push ไป remote"],
    correctAnswer: 1,
    explanation: "-a (all) คือ auto-add ไฟล์ที่ถูกติดตามแล้วและ modified, -m คือ message"
  },
  {
    id: 77,
    category: "Git Basics",
    question: "คำสั่ง git branch -d feature ทำอะไร?",
    options: ["สร้าง branch", "ลบ branch", "สลับไป branch", "รวม branch"],
    correctAnswer: 1,
    explanation: "-d (delete) ลบ branch ที่ระบุ ถ้า branch นั้นถูก merge แล้ว"
  },
  {
    id: 78,
    category: "Git Basics",
    question: "คำสั่ง git branch -D feature ต่างจาก -d อย่างไร?",
    options: ["สร้าง branch", "ลบ branch โดยไม่สนว่า merge หรือยัง", "สลับ branch", "แสดง branch"],
    correctAnswer: 1,
    explanation: "-D (force delete) ลบ branch ทันทีโดยไม่ตรวจสอบว่า merge แล้วหรือไม่"
  },
  {
    id: 79,
    category: "Git Basics",
    question: "คำสั่ง git log --oneline ทำอะไร?",
    options: ["แสดง log แบบละเอียด", "แสดง log บรรทัดเดียวต่อ commit", "แสดงเฉพาะ commit ล่าสุด", "ลบ log"],
    correctAnswer: 1,
    explanation: "--oneline แสดงแต่ละ commit ในบรรทัดเดียว (short hash + message)"
  },
  {
    id: 80,
    category: "Git Basics",
    question: "คำสั่ง git remote -v ทำอะไร?",
    options: ["สร้าง remote", "แสดงรายการ remote repositories", "ลบ remote", "อัปเดต remote"],
    correctAnswer: 1,
    explanation: "-v (verbose) แสดงรายการ remote พร้อม URL ของ fetch และ push"
  },
  {
    id: 81,
    category: "Git Basics",
    question: "คำสั่ง git fetch origin ทำอะไร?",
    options: ["ดึงการเปลี่ยนแปลงจาก remote แต่ไม่ merge", "ดึงและ merge", "ส่งไป remote", "ลบ remote"],
    correctAnswer: 0,
    explanation: "git fetch ดึงข้อมูลจาก remote แต่ไม่รวมเข้า current branch (ต่างจาก pull)"
  },
  {
    id: 82,
    category: "Git Basics",
    question: "คำสั่ง git reset HEAD file.txt ทำอะไร?",
    options: ["ลบไฟล์", "เอาไฟล์ออกจาก staged area", "ย้อนกลับไป commit ก่อนหน้า", "แสดงไฟล์"],
    correctAnswer: 1,
    explanation: "reset HEAD เอาไฟล์ออกจาก staged area (unstage) แต่ไม่ย้อนการแก้ไข"
  },
  {
    id: 83,
    category: "Git Basics",
    question: "คำสั่ง git show <commit-hash> ทำอะไร?",
    options: ["แสดงรายละเอียดของ commit นั้น", "แสดงทุก commit", "ลบ commit", "ย้อนกลับไป commit"],
    correctAnswer: 0,
    explanation: "git show แสดงรายละเอียดของ commit ที่ระบุ รวมถึง diff ของการเปลี่ยนแปลง"
  },
  {
    id: 84,
    category: "Git Basics",
    question: "คำสั่ง git init ทำอะไร?",
    options: ["โคลน repository", "สร้าง repository ใหม่", "เชื่อมต่อ remote", "ลบ repository"],
    correctAnswer: 1,
    explanation: "git init สร้าง Git repository ใหม่ (สร้าง .git directory) ใน directory ปัจจุบัน"
  },
  {
    id: 85,
    category: "Git Basics",
    question: "fast-forward merge คืออะไร?",
    options: ["merge ที่สร้าง commit ใหม่เสมอ", "merge ที่ไม่มีการแยก branch", "merge ที่ย้าย pointer โดยไม่สร้าง commit ใหม่", "merge ที่ลบ branch"],
    correctAnswer: 2,
    explanation: "fast-forward merge เกิดเมื่อ target branch ไม่มีการเปลี่ยนแปลง แค่ย้าย pointer ไปหา source"
  },

  // ==================== VIM BASICS - 20 ข้อ ====================
  {
    id: 86,
    category: "Vim Basics",
    question: "ใน Vim กดปุ่มใดเพื่อเข้า Insert mode?",
    options: ["v", "i", ":", "Esc"],
    correctAnswer: 1,
    explanation: "i (insert) เข้า Insert mode เพื่อพิมพ์ข้อความ จะขึ้น -- INSERT -- ที่ด้านล่าง"
  },
  {
    id: 87,
    category: "Vim Basics",
    question: "ใน Vim กดปุ่มใดเพื่อกลับสู่ Normal mode?",
    options: ["i", "Esc", ":", "v"],
    correctAnswer: 1,
    explanation: "Esc (Escape) ใช้ออกจาก Insert mode หรือโหมดอื่น กลับสู่ Normal mode"
  },
  {
    id: 88,
    category: "Vim Basics",
    question: "คำสั่ง :w ใน Vim ทำอะไร?",
    options: ["เขียน (save) ไฟล์", "ออกจาก Vim", "ค้นหา", "แทนที่ข้อความ"],
    correctAnswer: 0,
    explanation: ":w (write) บันทึกการเปลี่ยนแปลงลงไฟล์"
  },
  {
    id: 89,
    category: "Vim Basics",
    question: "คำสั่ง :q ใน Vim ทำอะไร?",
    options: ["บันทึกไฟล์", "ออกจาก Vim", "ค้นหา", "ยกเลิก"],
    correctAnswer: 1,
    explanation: ":q (quit) ออกจาก Vim ถ้ามีการเปลี่ยนแปลงที่ไม่ได้บันทึกจะเตือน"
  },
  {
    id: 90,
    category: "Vim Basics",
    question: "คำสั่ง :wq ใน Vim ทำอะไร?",
    options: ["บันทึกและออก", "ออกโดยไม่บันทึก", "ค้นหาและแทนที่", "ยกเลิกการเปลี่ยนแปลง"],
    correctAnswer: 0,
    explanation: ":wq (write and quit) บันทึกไฟล์และออกจาก Vim หรือใช้ :x ก็ได้"
  },
  {
    id: 91,
    category: "Vim Basics",
    question: "คำสั่ง :q! ใน Vim ทำอะไร?",
    options: ["บันทึกและออก", "ออกโดยไม่บันทึกการเปลี่ยนแปลง", "ค้นหา", "แทนที่"],
    correctAnswer: 1,
    explanation: ":q! (quit force) ออกจาก Vim โดยไม่บันทึกการเปลี่ยนแปลงใดๆ"
  },
  {
    id: 92,
    category: "Vim Basics",
    question: "ใน Normal mode กด dd ทำอะไร?",
    options: ["ลบตัวอักษร", "ลบบรรทัดปัจจุบัน", "คัดลอกบรรทัด", "วางข้อความ"],
    correctAnswer: 1,
    explanation: "dd (delete line) ลบบรรทัดปัจจุบันทั้งบรรทัด"
  },
  {
    id: 93,
    category: "Vim Basics",
    question: "ใน Normal mode กด yy ทำอะไร?",
    options: ["ลบบรรทัด", "คัดลอก (yank) บรรทัดปัจจุบัน", "วางข้อความ", "ค้นหา"],
    correctAnswer: 1,
    explanation: "yy (yank line) คัดลอกบรรทัดปัจจุบันไว้ใน buffer"
  },
  {
    id: 94,
    category: "Vim Basics",
    question: "ใน Normal mode กด p ทำอะไร?",
    options: ["คัดลอก", "วาง (paste) ข้อความที่ yank ไว้", "ลบ", "ค้นหา"],
    correctAnswer: 1,
    explanation: "p (put) วางข้อความที่คัดลอกไว้ (yank หรือ delete) หลัง cursor"
  },
  {
    id: 95,
    category: "Vim Basics",
    question: "ใน Normal mode กด P (ตัวใหญ่) ทำอะไร?",
    options: ["วางก่อน cursor", "วางหลัง cursor", "พิมพ์ตัว P", "ลบ"],
    correctAnswer: 0,
    explanation: "P (uppercase) วางข้อความก่อน (before) cursor ต่างจาก p ที่วางหลัง cursor"
  },
  {
    id: 96,
    category: "Vim Basics",
    question: "คำสั่ง /searchterm ใน Normal mode ทำอะไร?",
    options: ["แทนที่ข้อความ", "ค้นหาข้อความ", "บันทึก", "ออก"],
    correctAnswer: 1,
    explanation: "/ ตามด้วยข้อความ ใช้ค้นหาข้อความในไฟล์ กด n เพื่อไปต่อไป, N เพื่อย้อนกลับ"
  },
  {
    id: 97,
    category: "Vim Basics",
    question: "คำสั่ง :%s/old/new/g ทำอะไร?",
    options: ["ค้นหา old", "แทนที่ old ด้วย new ทั้งไฟล์", "ลบ old", "คัดลอก old"],
    correctAnswer: 1,
    explanation: ":%s (substitute) แทนที่ข้อความ % = ทั้งไฟล์, g = global (ทุกตัวในบรรทัด)"
  },
  {
    id: 98,
    category: "Vim Basics",
    question: "ใน Normal mode กด u ทำอะไร?",
    options: ["undo (ยกเลิก)", "redo (ทำซ้ำ)", "บันทึก", "ออก"],
    correctAnswer: 0,
    explanation: "u (undo) ยกเลิกการเปลี่ยนแปลงล่าสุด"
  },
  {
    id: 99,
    category: "Vim Basics",
    question: "ใน Normal mode กด Ctrl+r ทำอะไร?",
    options: ["undo", "redo", "replace", "refresh"],
    correctAnswer: 1,
    explanation: "Ctrl+r (redo) ทำซ้ำการเปลี่ยนแปลงที่ถูก undo"
  },
  {
    id: 100,
    category: "Vim Basics",
    question: "กด v ใน Normal mode เข้าสู่โหมดใด?",
    options: ["Insert mode", "Visual mode", "Command mode", "Replace mode"],
    correctAnswer: 1,
    explanation: "v (visual) เข้า Visual mode สำหรับเลือกข้อความแบบ character-wise"
  },
  {
    id: 101,
    category: "Vim Basics",
    question: "กด V (ตัวใหญ่) ใน Normal mode เข้าสู่โหมดใด?",
    options: ["Visual mode แบบ character", "Visual mode แบบ line", "Visual mode แบบ block", "Insert mode"],
    correctAnswer: 1,
    explanation: "V (uppercase) เข้า Visual line mode เลือกทั้งบรรทัด"
  },
  {
    id: 102,
    category: "Vim Basics",
    question: "กด Ctrl+v ใน Normal mode เข้าสู่โหมดใด?",
    options: ["Visual mode แบบ block", "Visual mode แบบ line", "Insert mode", "Command mode"],
    correctAnswer: 0,
    explanation: "Ctrl+v เข้า Visual block mode เลือกเป็นบล็อกสี่เหลี่ยม (ใช้กับตาราง)"
  },
  {
    id: 103,
    category: "Vim Basics",
    question: "ใน Normal mode กด x ทำอะไร?",
    options: ["ลบตัวอักษรที่ cursor", "ลบบรรทัด", "คัดลอก", "วาง"],
    correctAnswer: 0,
    explanation: "x ลบตัวอักษรที่ cursor อยู่ (เหมือน Delete key)"
  },
  {
    id: 104,
    category: "Vim Basics",
    question: "ใน Normal mode กด r ตามด้วยตัวอักษร ทำอะไร?",
    options: ["แทนที่ตัวอักษรปัจจุบัน", "แทนที่ทั้งบรรทัด", "ค้นหา", "ลบ"],
    correctAnswer: 0,
    explanation: "r (replace) แทนที่ตัวอักษรตำแหน่ง cursor ด้วยตัวอักษรที่พิมพ์ต่อไป"
  },
  {
    id: 105,
    category: "Vim Basics",
    question: "คำสั่ง :set number ทำอะไร?",
    options: ["แสดงหมายเลขบรรทัด", "นับจำนวนบรรทัด", "ไปยังบรรทัดที่ระบุ", "ลบหมายเลข"],
    correctAnswer: 0,
    explanation: ":set number หรือ :set nu แสดงหมายเลขบรรทัดทางด้านซ้าย"
  },

  // ==================== LOG READING & BASIC ANALYSIS - 15 ข้อ ====================
  {
    id: 106,
    category: "Log Reading & Basic Analysis",
    question: "คำสั่งใดที่ใช้ติดตาม log file แบบ real-time?",
    options: ["cat", "tail -f", "head", "less"],
    correctAnswer: 1,
    explanation: "tail -f (follow) ติดตามไฟล์แบบ real-time แสดงข้อมูลใหม่ทันทีที่เพิ่มเข้ามา"
  },
  {
    id: 107,
    category: "Log Reading & Basic Analysis",
    question: "คำสั่งใดที่ใช้ค้นหา 'ERROR' ใน log file?",
    options: ["find", "grep", "search", "locate"],
    correctAnswer: 1,
    explanation: "grep 'ERROR' logfile ค้นหาและแสดงบรรทัดที่มีคำว่า ERROR"
  },
  {
    id: 108,
    category: "Log Reading & Basic Analysis",
    question: "คำสั่ง cat /var/log/syslog | grep 'error' ทำอะไร?",
    options: ["แสดงทั้งไฟล์", "กรองเฉพาะบรรทัดที่มี 'error'", "ลบบรรทัดที่มี 'error'", "นับจำนวนบรรทัด"],
    correctAnswer: 1,
    explanation: "pipe (|) ส่ง output ของ cat ไปเป็น input ของ grep กรองเฉพาะบรรทัดที่มี 'error'"
  },
  {
    id: 109,
    category: "Log Reading & Basic Analysis",
    question: "คำสั่งใดที่ใช้ดู 20 บรรทัดสุดท้ายของ log file?",
    options: ["head -20", "tail -20", "last -20", "end -20"],
    correctAnswer: 1,
    explanation: "tail -n 20 หรือ tail -20 แสดง 20 บรรทัดสุดท้ายของไฟล์"
  },
  {
    id: 110,
    category: "Log Reading & Basic Analysis",
    question: "คำสั่ง grep -c 'pattern' log.txt ทำอะไร?",
    options: ["แสดงบรรทัดที่ตรงกัน", "นับจำนวนบรรทัดที่ตรงกัน", "ลบบรรทัดที่ตรงกัน", "คัดลอกบรรทัด"],
    correctAnswer: 1,
    explanation: "-c (count) นับจำนวนบรรทัดที่ตรงกับ pattern แต่ไม่แสดงบรรทัด"
  },
  {
    id: 111,
    category: "Log Reading & Basic Analysis",
    question: "คำสั่ง tail -f app.log | grep --line-buffered 'ERROR' ใช้ทำอะไร?",
    options: ["ติดตาม log และกรอง ERROR แบบ real-time", "ลบ ERROR จาก log", "นับจำนวน ERROR", "แสดง log ทั้งหมด"],
    correctAnswer: 0,
    explanation: "--line-buffered ทำให้ grep แสดงผลทันทีที่มีบรรทัดใหม่ ไม่รอ buffer เต็ม"
  },
  {
    id: 112,
    category: "Log Reading & Basic Analysis",
    question: "คำสั่ง grep -v 'INFO' log.txt ทำอะไร?",
    options: ["แสดงเฉพาะบรรทัดที่มี INFO", "แสดงบรรทัดที่ไม่มี INFO", "ลบ INFO", "นับ INFO"],
    correctAnswer: 1,
    explanation: "-v (invert match) แสดงบรรทัดที่ไม่ตรงกับ pattern (กรอง INFO ออก)"
  },
  {
    id: 113,
    category: "Log Reading & Basic Analysis",
    question: "คำสั่งใดที่ใช้ดูบรรทัดที่ 50-60 ของไฟล์?",
    options: ["head -60 | tail -10", "tail -60 | head -10", "sed -n '50,60p'", "ถูกทั้ง a และ c"],
    correctAnswer: 3,
    explanation: "head -60 | tail -10 แสดงบรรทัด 51-60 sed -n '50,60p' แสดงบรรทัด 50-60 โดยตรง"
  },
  {
    id: 114,
    category: "Log Reading & Basic Analysis",
    question: "คำสั่ง wc -l access.log ทำอะไร?",
    options: ["นับจำนวนคำ", "นับจำนวนบรรทัด", "นับจำนวนตัวอักษร", "นับจำนวน IP"],
    correctAnswer: 1,
    explanation: "wc -l (line count) นับจำนวนบรรทัดในไฟล์"
  },
  {
    id: 115,
    category: "Log Reading & Basic Analysis",
    question: "คำสั่ง grep '192.168.1.1' /var/log/auth.log ใช้หาอะไร?",
    options: ["error ในระบบ", "log ที่เกี่ยวกับ IP 192.168.1.1", "user ที่ login", "เวลาปัจจุบัน"],
    correctAnswer: 1,
    explanation: "ค้นหา log entries ที่มี IP address 192.168.1.1 มักใช้ตรวจสอบการเข้าถึงจาก IP นั้น"
  },
  {
    id: 116,
    category: "Log Reading & Basic Analysis",
    question: "คำสั่ง tail -F /var/log/app.log ต่างจาก tail -f อย่างไร?",
    options: ["ไม่ต่างกัน", "-F ติดตามแม้ไฟล์ถูกลบหรือสร้างใหม่", "-F เร็วกว่า", "-F แสดงมากกว่า"],
    correctAnswer: 1,
    explanation: "-F (capital) ติดตามชื่อไฟล์ แม้ไฟล์ถูกลบหรือสร้างใหม่ (log rotation) ส่วน -f ติดตาม file descriptor"
  },
  {
    id: 117,
    category: "Log Reading & Basic Analysis",
    question: "คำสั่ง grep -E '^[0-9]{4}-[0-9]{2}-[0-9]{2}' log.txt ค้นหาอะไร?",
    options: ["ตัวเลข 4 หลัก", "วันที่ในรูปแบบ YYYY-MM-DD", "เวลา", "IP address"],
    correctAnswer: 1,
    explanation: "-E (extended regex) ใช้ regex ค้นหาวันที่รูปแบบ YYYY-MM-DD ที่ขึ้นต้นบรรทัด (^)"
  },
  {
    id: 118,
    category: "Log Reading & Basic Analysis",
    question: "คำสั่ง sort log.txt | uniq -c | sort -rn ทำอะไร?",
    options: ["เรียงลำดับ log", "นับและแสดงความถี่ของแต่ละบรรทัด เรียงจากมากไปน้อย", "ลบบรรทัดซ้ำ", "ค้นหา pattern"],
    correctAnswer: 1,
    explanation: "sort ก่อนใช้ uniq, uniq -c นับความถี่, sort -rn เรียงตัวเลขมากไปน้อย"
  },
  {
    id: 119,
    category: "Log Reading & Basic Analysis",
    question: "คำสั่งใดที่ใช้ดู log ย้อนหลัง 1 ชั่วโมงจากไฟล์ที่มี timestamp?",
    options: ["grep $(date -d '1 hour ago' '+%H') log.txt", "tail -100", "head -50", "cat log.txt"],
    correctAnswer: 0,
    explanation: "ใช้ date command หาเวลา 1 ชั่วโมงก่อน แล้ว grep หา log ที่มีชั่วโมงนั้น"
  },
  {
    id: 120,
    category: "Log Reading & Basic Analysis",
    question: "คำสั่ง multitail /var/log/app.log /var/log/error.log ทำอะไร?",
    options: ["รวมไฟล์ log", "แสดงหลายไฟล์ log พร้อมกันในหน้าจอเดียว", "เปรียบเทียบ log", "ลบ log"],
    correctAnswer: 1,
    explanation: "multitail เป็นเครื่องมือที่แสดงหลายไฟล์ log พร้อมกันในหน้าจอเดียว แยกเป็นส่วนๆ"
  }
];

export const categories = [
  "Programming Fundamentals (Python)",
  "Command Line (Linux/Unix)",
  "Git Basics",
  "Vim Basics",
  "Log Reading & Basic Analysis"
];
