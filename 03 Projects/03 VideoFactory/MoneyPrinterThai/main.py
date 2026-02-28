import os
import asyncio
import google.generativeai as genai
import edge_tts
from moviepy.editor import *
from PIL import Image, ImageFont, ImageDraw, ImageFilter 
import numpy as np

# 🔥 แก้บั๊ก PIL Crash
if not hasattr(Image, 'ANTIALIAS'):
    Image.ANTIALIAS = Image.LANCZOS

# =================ตั้งค่า (CONFIG)=================
API_KEY = "AIzaSyBC53d1ZO1jrXVsG_vD_OX-hleZf7XFtmA" 

# ใช้ฟอนต์ Tahoma
FONT_PATH = "C:\\Windows\\Fonts\\tahoma.ttf" 

BASE_DIR = os.getcwd()
INPUT_DIR = os.path.join(BASE_DIR, "inputs")
OUTPUT_FILENAME = "final_full_screen.mp4"
PRODUCT_NAME = "ไม้ถูพื้นรุ่นขี้เกียจ"
# =================================================

genai.configure(api_key=API_KEY.strip(), transport='rest')

# --- 🤖 หาโมเดล ---
def get_gemini_model():
    print("🔍 กำลังค้นหาโมเดล...")
    try:
        for m in genai.list_models():
            if 'generateContent' in m.supported_generation_methods:
                if 'flash' in m.name: return genai.GenerativeModel(m.name)
        for m in genai.list_models():
            if 'generateContent' in m.supported_generation_methods: return genai.GenerativeModel(m.name)
    except: pass
    return genai.GenerativeModel('gemini-pro')

model = get_gemini_model()
print(f"✅ เชื่อมต่อ Gemini สำเร็จ")

# --- กราฟิก ---
def create_thai_text_image(text, fontsize, color, size):
    try: font = ImageFont.truetype(FONT_PATH, fontsize)
    except: font = ImageFont.load_default()

    img = Image.new('RGBA', size, (255, 255, 255, 0))
    draw = ImageDraw.Draw(img)
    
    left, top, right, bottom = draw.textbbox((0, 0), text, font=font)
    text_width = right - left
    text_height = bottom - top

    x = (size[0] - text_width) / 2
    y = (size[1] - text_height) / 2
    
    stroke_width = 4
    draw.text((x, y), text, font=font, fill=color, stroke_width=stroke_width, stroke_fill="black")
    return np.array(img)

def create_blurred_bg(img_path, w, h):
    pil_img = Image.open(img_path)
    ratio = h / pil_img.height
    new_w = int(pil_img.width * ratio)
    bg = pil_img.resize((new_w, h), Image.LANCZOS)
    bg = bg.filter(ImageFilter.GaussianBlur(radius=30))
    clip = ImageClip(np.array(bg))
    if clip.w > w: clip = clip.crop(x_center=clip.w/2, width=w, height=h)
    else: clip = clip.resize(width=w).crop(y_center=clip.h/2, width=w, height=h)
    return clip.fl_image(lambda image: (0.5 * image).astype('uint8'))

async def main_process():
    try:
        print("🚀 เริ่มเดินเครื่อง (V.Final Fix Render)...")

        # 1. คิดบท
        print("🧠 1. คิดบท...")
        prompt = f"สินค้า: {PRODUCT_NAME}. โจทย์: ขอสคริปต์ TikTok สั้นๆ 30 วิ ภาษาไทย วัยรุ่นผู้ชายก็ได้หญิงก็ได้ ตื่นเต้น (เอาแค่บทพูดเพียวๆ)"
        response = model.generate_content(prompt)
        script = response.text.replace("*", "").strip()
        print(f"📝 บท: {script[:30]}...")

        # 2. พากย์เสียง
        print("🗣️ 2. พากย์เสียง...")
        voice_file = "temp_voice.mp3"
        await edge_tts.Communicate(script, "th-TH-PremwadeeNeural").save(voice_file)
        
        audio = AudioFileClip(voice_file)
        print(f"   --> ความยาวเสียง: {audio.duration} วินาที")

        # 3. ตัดต่อ
        print("🎬 3. ประกอบร่างเต็มจอ...")
        duration = audio.duration + 1.0
        
        image_files = [os.path.join(INPUT_DIR, f) for f in os.listdir(INPUT_DIR) if f.endswith(('jpg', 'png'))]
        if not image_files: print("❌ ไม่เจอรูปใน inputs!"); return

        clip_duration = duration / len(image_files)
        final_clips = []

        for img_path in image_files:
            bg = create_blurred_bg(img_path, 720, 1280).set_duration(clip_duration)
            fg = ImageClip(img_path).set_duration(clip_duration).resize(width=720)
            fg = fg.set_position("center")
            combined = CompositeVideoClip([bg, fg], size=(720, 1280))
            final_clips.append(combined)

        video_track = concatenate_videoclips(final_clips, method="compose")

        # 4. ใส่พาดหัว
        print("🎨 4. ใส่พาดหัว...")
        txt_img = create_thai_text_image(PRODUCT_NAME, 80, "#FFD700", (720, 200))
        
        if txt_img is not None:
            txt_clip = ImageClip(txt_img).set_duration(duration).set_position(("center", 150))
            final_video = CompositeVideoClip([video_track, txt_clip])
        else:
            final_video = video_track

        # ยัดเสียงใส่ก้อนสุดท้าย
        final_video = final_video.set_audio(audio)

        # 5. Export (แก้จุดที่พังเมื่อกี้)
        print(f"💾 5. Render: {OUTPUT_FILENAME}")
        
        # ✅ ใช้สูตรนี้: AAC + .m4a (มาตรฐานโลก ไม่ตีกันแน่นอน)
        final_video.write_videofile(
            OUTPUT_FILENAME, 
            fps=24, 
            codec='libx264', 
            audio_codec='aac',             # ใช้ AAC
            temp_audiofile='temp-audio.m4a', # คู่กับ .m4a
            remove_temp=True
        )
        
        # ถ้าอยากฟังเสียงดิบๆ ให้เอาบรรทัดล่างนี้ออก
        if os.path.exists(voice_file): os.remove(voice_file) 
        
        print("\n✨✨✨ สำเร็จ! เช็คไฟล์ final_full_screen.mp4 ได้เลยครับ ✨✨✨")

    except Exception as e:
        print(f"\n❌❌ เกิดข้อผิดพลาด: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    asyncio.run(main_process())