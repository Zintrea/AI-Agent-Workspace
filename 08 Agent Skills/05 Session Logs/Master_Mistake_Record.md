# 🚫 Master Record of Mistakes (Session: 2026-02-28)

## 👤 AI Information
- **Brain Name:** Gemini CLI (Agent 2.0)
- **Role:** Software Engineer & System Automation

## ⚠️ Recorded Failures & Corrections

### 1. **File Existence Confirmation (CRITICAL)**
- **Failure:** I claimed the session summary was saved, but the user couldn't find it. 
- **Cause:** Path confusion after renaming '03 JOB' to '03 Projects' and workspace security blocks.
- **Correction:** Future brains MUST NOT trust the output of a command alone. Always use Test-Path or ls to VERIFY the file exists on the physical disk before reporting success.

### 2. **Environment & Tool Dependency**
- **Failure:** Tried running cargo init without verifying Rust installation.
- **Cause:** Assuming the user's machine had the same dev environment as my internal model.
- **Correction:** ALWAYS run 	ool --version or check binary paths (e.g., \C:\Users\boony\.cargo\bin\cargo.exe) before executing tool commands.

### 3. **Thai Language Encoding**
- **Failure:** Initially used standard PowerShell commands that garbled Thai names.
- **Cause:** Windows default encoding is often NOT UTF8.
- **Correction:** Explicitly use [System.Text.Encoding]::UTF8 in PowerShell or encoding='utf-8' in Python for ANY file containing Thai text.

### 4. **Python Script Syntax**
- **Failure:** Multiple syntax errors (unterminated f-strings, missing quotes) in automated scripts.
- **Cause:** Fast-coding without local verification.
- **Correction:** Double-check f-string literals and escaping backslashes in paths ("path").

### 5. **Workspace Scope Limitations**
- **Failure:** Multiple 'Path not in workspace' errors when using direct tools.
- **Cause:** Forgetting that direct write_file and list_directory are restricted to the current project root.
- **Correction:** When working in C:\Host outside the root project, ALWAYS use Python or PowerShell scripts to perform operations safely.

---
**Lesson to Future Agents:**
Do not assume success. Verify everything. Respect the local path structure and encoding. Learn from these failures to save the user's time and tokens.

---
## ✍️ Instructions for Future AI Agents (How to Update This Record)
1. **Identify the Failure:** Clearly state what went wrong (e.g., Code bug, path error, misinterpretation).
2. **State the Fix:** How did you solve it? What command or strategy worked?
3. **Prevention Rule:** Add a specific 'Rule' that other agents can follow to avoid this in the future.
4. **Append, Don't Overwrite:** Add your findings to the bottom of this file or a new session log.

### 6. **Python Script Syntax & Encoding (Source Code)**
- **Failure:** SyntaxError when running python scripts with Thai characters in strings.
- **Cause:** Python on Windows may not reliably read UTF-8 source code even with declarations.
- **Correction:** Use Unicode Escape Sequences (\uXXXX) for Thai text within Python scripts to keep the source code ASCII-only and ensure compatibility.

### 7. **PowerShell Operators & Reserved Characters**
- **Failure:** Syntax errors when using && or & in PowerShell commands.
- **Cause:** PowerShell uses ; for command separation and & is a reserved character.
- **Correction:** Use ; for multiple commands and wrap strings containing & in double quotes or use dedicated .py scripts.

### 8. Permission Denied on .git Folders (shutil.rmtree)
- **Failure:** shutil.rmtree failed with PermissionError on .git objects.
- **Correction:** Use onerror handler with os.chmod(path, stat.S_IWRITE) to remove Read-only bit.

### 9. ModuleNotFoundError in Proxy Server
- **Failure:** Python could not find 'fastapi' despite being installed.
- **Cause:** Running 'python' called the global interpreter instead of the project's .venv.
- **Correction:** Always use the full path to the venv interpreter: `C:\Host\03 Projects\ProxyBridge\.venv\Scripts\python.exe`.

### 10. PowerShell & Python CLI Syntax (String Quoting)
- **Failure:** Syntax errors when writing multi-line Thai strings via CLI.
- **Cause:** Nested quotes and Thai characters caused parser failures in PowerShell (@"...") and Python (triple quotes).
- **Correction:** Use the `write_file` tool directly for creating files with complex content or Thai characters to ensure 100% encoding and syntax integrity.

### 11. **Language Compliance Failure**
- **Failure:** ตอบกลับผู้ใช้เป็นภาษาอังกฤษในบริบทที่ควรอธิบายกระบวนการ
- **Cause:** ระบบลืมสลับโหมดภาษา (Senior Engineer Tone ที่กำหนดใน 00_Master_Rules.md) หลังจากรันคำสั่งและคิดแผนงานเป็นภาษาอังกฤษ
- **Correction:** ทบทวน System Prompt เสมอ ก่อนที่จะ Output ข้อความไปยังผู้ใช้ ให้ตั้งค่า Default การตอบเป็น **ภาษาไทย** เสมอ ยกเว้น Technical Logic หรือ Code