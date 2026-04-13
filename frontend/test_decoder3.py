import urllib.request, json
url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=AIzaSyD-YwKHB4T6dSJktMes-gll--ao61O_jtA'
payload = {
    "contents": [{"parts": [{"text": "Explain this medical finding in simple, empathetic terms for a patient: \"Scan shows 8mm spiculated nodule in the apical segment of the right upper lobe.\""}]}],
    "systemInstruction": {"parts": [{"text": "You are an expert oncologist with 20 years experience. Your goal is to simplify complex scan findings without losing clinical urgency if needed."}]}
}
data = json.dumps(payload).encode('utf-8')
req = urllib.request.Request(url, data=data, headers={'Content-Type':'application/json'})
try:
    res = urllib.request.urlopen(req)
    print("SUCCESS gemini-flash-latest")
    print(res.read().decode()[:50])
except Exception as e:
    print("ERROR:", e)
    if hasattr(e, 'read'):
        print(e.read().decode())
