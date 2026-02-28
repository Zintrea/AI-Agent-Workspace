---
name: project-standards
description: Mandatory standards for creating and managing any project in this workspace, including naming, Git, and venv rules.
---

# 🛠️ Project Standards & Conventions

This skill defines the mandatory standards for creating and managing any project in this workspace.

## 📏 Naming Conventions
- **Files & Folders:** Always use `CamelCaseFormat` (PascalCase). 
  - ✅ `MyMcpClient`, `YoutubeSummarizer`, `DataProcessor.py`
  - ❌ `my-mcp-client`, `youtube_summarizer`, `data_processor.py`

## 📦 Python Environment
- **Virtual Environments:** Always create a `venv` folder in the project root.
- **Activation:** Ensure all dependencies are installed within this `venv`.
- **Requirements:** Always include a `requirements.txt` file.

## 🔗 Version Control (Git)
- **Initialization:** Run `git init` immediately upon project creation.
- **Ignore Files:** Always create a `.gitignore` file. 
  - Must include: `venv/`, `__pycache__/`, `.env`, and OS-specific files (e.g., `Thumbs.db`).
- **Commits:** Follow clean commit message standards.
