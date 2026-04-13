import urllib.request, json
url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyD-YwKHB4T6dSJktMes-gll--ao61O_jtA'
payload = {
    "contents": [{"parts": [{"text": "Hello"}]}],
    "systemInstruction": {"parts": [{"text": "You are the Respire AI clinical support agent. Answer questions about lung health, imaging technology, and detection methods. Be professional and concise."}]}
}
data = json.dumps(payload).encode('utf-8')
req = urllib.request.Request(url, data=data, headers={'Content-Type':'application/json'})
try:
    res = urllib.request.urlopen(req)
    print("SUCCESS CHATBOT")
    print(res.read().decode()[:50])
except Exception as e:
    print("ERROR:", e)
