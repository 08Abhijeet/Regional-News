import requests

# Replace with your actual Gemini API key
GEMINI_API_KEY = "AIzaSyBbGszIpzsiWB10Buu6OQeyxol4fPsob-0"
GEMINI_API_URL = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={GEMINI_API_KEY}"

def translate_to_english(text):
    headers = {
        "Content-Type": "application/json"
    }
    data = {
        "contents": [
            {"parts": [
                {"text": f"Translate the following text to simple English:\n{text}"}
            ]}
        ]
    }
    response = requests.post(GEMINI_API_URL, headers=headers, json=data)
    try:
        result = response.json()
        if "candidates" in result and len(result["candidates"]) > 0:
            return result["candidates"][0]["content"]["parts"][0]["text"]
        elif "error" in result:
            return f"API Error: {result['error'].get('message', 'Unknown error')}"
        else:
            return "Unknown error: Unexpected API response."
    except Exception as e:
        return f"Exception: {str(e)}"