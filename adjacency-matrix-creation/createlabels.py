
from cProfile import label
import json
import os
import numpy as np


def readJson():
    f = open("test.json", "r")
    root = json.loads(f.read())
    f.close()
    return root


mydict = {}


def processnodes(root):
    global mydict
    mydict[root["name"]] = root["ai-label"]

    try:
        for node in root["children"]:
            processnodes(node)
    except Exception as err:
        print(err)
        print("Error occurred in processnodes")


def main():
    global mydict
    labels = []
    root = readJson()
    processnodes(root)
    for x in mydict:
        labels.append(mydict[x]) 
    
    labels = np.array(labels, dtype = float)    
        
    


