import urllib.request, json
url = 'https://generativelanguage.googleapis.com/v1beta/models?key=AIzaSyD-YwKHB4T6dSJktMes-gll--ao61O_jtA'
req = urllib.request.Request(url)
try:
    res = urllib.request.urlopen(req)
    data = json.loads(res.read().decode())
    for model in data.get('models', []):
        print(model['name'], "-", model['supportedGenerationMethods'])
except Exception as e:
    print("ERROR:", e)
