import urllib.request, urllib.error, json

url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyD-YwKHB4T6dSJktMes-gll--ao61O_jtA'
data = json.dumps({'contents':[{'parts':[{'text':'hi'}]}]}).encode('utf-8')
req = urllib.request.Request(url, data=data, headers={'Content-Type':'application/json'})

try:
    res = urllib.request.urlopen(req)
    print("SUCCESS")
    print(res.read().decode())
except urllib.error.HTTPError as e:
    print("ERROR:", e.code)
    print(e.read().decode())
