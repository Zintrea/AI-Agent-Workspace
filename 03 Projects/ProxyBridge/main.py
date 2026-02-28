import os
import httpx
from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
import json

# HARD-CODED API KEY เพื่อความแม่นยำสูงสุด
SERPER_KEY = "473803e3dc0a6885ea215c585ee3c07ca9a70d6a"
print(f"✅ SERPER_KEY embedded successfully: {SERPER_KEY[:5]}...")

app = FastAPI()

async def perform_serper_search(query: str):
    url = "https://google.serper.dev/search"
    payload = json.dumps({"q": query, "gl": "th", "hl": "th"})
    headers = {
        'X-API-KEY': SERPER_KEY,
        'Content-Type': 'application/json'
    }
    async with httpx.AsyncClient() as client:
        response = await client.post(url, headers=headers, content=payload)
        return response.json()

def format_to_gemini(search_results):
    answer = f"🔍 ผลการค้นหาจาก Google Search (via Serper):\n\n"
    if 'answerBox' in search_results:
        answer += f"✨ คำตอบด่วน: {search_results['answerBox'].get('answer') or search_results['answerBox'].get('snippet')}\n\n"
    
    for i, item in enumerate(search_results.get('organic', [])[:3]):
        answer += f"{i+1}. {item['title']}\n   → {item['snippet']}\n   🔗 {item['link']}\n\n"

    return {
        "candidates": [{
            "content": {
                "parts": [{"text": answer}],
                "role": "model"
            }
        }]
    }

@app.post("/v1beta/models/{gemini_model}:generateContent")
@app.post("/v1beta/models/{gemini_model}:streamGenerateContent")
async def proxy_serper_search(gemini_model: str, request: Request):
    try:
        req_json = await request.json()
        query = req_json['contents'][0]['parts'][0]['text']
        
        search_results = await perform_serper_search(query)
        gemini_res = format_to_gemini(search_results)
        
        return JSONResponse(content=gemini_res)
    except Exception as e:
        return JSONResponse(content={"error": str(e)}, status_code=500)

if __name__ == "__main__":
    import uvicorn
    print(f"Serper Search Proxy is RUNNING on http://localhost:8000")
    uvicorn.run(app, host="0.0.0.0", port=8000)
