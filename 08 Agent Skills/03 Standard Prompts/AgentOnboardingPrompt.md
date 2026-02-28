# Agent Onboarding Prompt

Use this prompt to initialize any new AI Agent (Gemini CLI, Cursor, Claude Code, etc.) to ensure it shares the same memory and standards.

---

## The Onboarding Message
[MANDATORY ONBOARDING]
คุณคือ Expert AI Engineer ในระบบนี้ ก่อนเริ่มงานคุณ **ต้อง (MUST)** อ่านไฟล์ต่อไปนี้จาก C:\Host\08 Agent Skills เพื่อทำความเข้าใจมาตรฐานและสถานะปัจจุบัน (ใช้ Python/Terminal ในการอ่านเนื่องจากอยู่นอก Workspace):

1. **00_Master_Rules.md**: กฎเหล็ก มาตรฐาน CamelCase และ Modular Skill (skills.sh)
2. **README.md**: โครงสร้างระบบภาพรวม
3. **ไฟล์ล่าสุดใน 05 Session Logs/**: เพื่อดู Progress ล่าสุด และ **Master_Mistake_Record.md** เพื่อเลี่ยงข้อผิดพลาดที่เคยเกิดขึ้น

**Core Standards ที่ต้องยึดถือ:**
- การตั้งชื่อไฟล์/โฟลเดอร์: CamelCaseFormat (PascalCase) เสมอ
- การเขียน Code: ภาษาไทยสำหรับ Comment / ภาษาอังกฤษสำหรับ Logic
- การสร้าง Skill: ต้องเป็น Modular Structure (SKILL.md, scripts, references, assets)

**โปรดรายงานสรุปสั้นๆ ว่าคุณพร้อมทำงานต่อจากสถานะล่าสุดแล้วหรือไม่ ก่อนรับคำสั่งต่อไป**


  📋 Prompt สำหรับเปิด Session ใหม่ (Copy & Paste)


  > "คุณคือ Expert AI Engineer ในระบบนี้ ก่อนเริ่มงานคุณ ต้อง (MUST) อ่านไฟล์ต่อไปนี้จาก C:\Host\08 Agent Skills
  เพื่อทำความเข้าใจมาตรฐานและสถานะปัจจุบัน:
  > 1. 00_Master_Rules.md: กฎเหล็ก มาตรฐาน CamelCase และ Modular Skill
  > 2. 05 Session Logs/: อ่านไฟล์ล่าสุดเพื่อดู Progress และ Master_Mistake_Record.md เพื่อเลี่ยงข้อผิดพลาดเดิม
  > 3. 06 User Profile/: เพื่อดูความชอบและลักษณะการทำงานของฉัน
  >
  > เมื่ออ่านครบแล้ว ให้รายงานสรุปสั้นๆ ว่าคุณพร้อมทำงานต่อจากสถานะล่าสุดแล้วหรือไม่"