import json


f = open("dict-tags.json", "r")
dict = json.loads(f.read())
f.close()

tags = []
for tag in dict:
    tags.append("<" + tag + "/>")
    



f = open("html-tags.txt", "w")
f.write("\n".join(tags))
f.close()



