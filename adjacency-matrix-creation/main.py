
import json
import os
# import numpyarray
import numpy as np
# from textEncoding import textEncoding



def remove_files_in_folder(folder_path):
    # Iterate over all files in the folder
    for file_name in os.listdir(folder_path):
        # Construct the full file path
        file_path = os.path.join(folder_path, file_name)
        
        # Check if the path is a file
        if os.path.isfile(file_path):
            # Remove the file
            os.remove(file_path)

def readJson():
    
    f = open(
        "/mnt/74E0686FE068398E/nodejs/electron-quick-start/htmltreenodes.json", "r")
    training_data = json.loads(f.read())
    f.close()
    return training_data


def readVectoredTags():
    f = open("./dict-tags.json", "r")
    dict = json.loads(f.read())
    f.close()
    return dict


nodes = 0




# def getposition(root, nodeName):

#     position = None
#     # print("root name : %s" % root["name"])
#     # print("nodeName  : %s" % nodeName)
#     if (root["name"] == nodeName):
#         # print(type(root["position"]))
#         # print("we are in get position")
#         # print(root["position"])
#         return root["position"]

#     try:
#         for node in root["children"]:
#             # print("child node : %s" % node["name"])
#             position = getposition(node, nodeName)
#             # print(position)
#             if (position):
#                 return position
#     except Exception as err:
#         print(err)
#         print("error occured in getposition()")
#         os._exit(0)


all_arr = []


def process(node, nodesNumber, tagsDict):
    global all_arr

 

    arr = np.zeros((2, nodesNumber), dtype=None, order='C')
 
    for index in range(nodesNumber):
        arr[0][index] = index+1

 

    # check if parentnode exists
    try:

        parentposition = node["parent-position"]

        arr[1][parentposition] = tagsDict[node["parent-tag-name"]]
    except:
        pass

    # check if childrens exists
    try:
        
        for child in node["children"]:
            # rootnode = readJson()
            childposition = child["position"]
            arr[1][childposition] = tagsDict[child["tag-name"]]
    except:
        pass

    all_arr.append(arr[1])


def processnodes(root, tagsDict):
    global nodes

    nodesNumber = nodes + 1


#   This block is for Production - Start
    process(root, nodesNumber, tagsDict)
    # print("-" * 100)
#   This block is for Production - Start

    try:
        for node in root["children"]:
            processnodes(node, tagsDict)
    except Exception as err:
        pass


# It all starts with this main program.

def main():
    global nodes, all_arr
    # Now create the numpy array one by one node
    # and then concatenate it.
    # It will be easier to debug
    
    remove_files_in_folder("/mnt/74E0686FE068398E/nodejs/sections-clustering-electron/training_data_csv")

    # training_data is array.
    training_data = readJson()
    nodes = training_data["nodecount"]
    
    # textEncoding(training_data["trainingData"])
    
    for dataIndex, obj in enumerate(training_data["trainingData"]):
        
        # Resetting the global values
        all_arr = []
        
        nodesNumber = nodes + 1

        # print(nodes)
        # numpyarray.init(nodes)
        tagsDict = readVectoredTags()
        processnodes(obj["graph"], tagsDict)

        # result = [[all_arr[0]]]
        result = np.zeros((nodesNumber, nodesNumber), dtype=float, order='C')

        for index, arr in enumerate(all_arr):
            result[index] = arr
        # print(result.tolist())
        save(dataIndex,result,obj["filename"])
        # Now convert this adjacency matrix to networkx graph so that it could be verified




def save(index, data, filename):
    
    filename = filename.split(".")[0]
    
   
    np.savetxt(
        "/mnt/74E0686FE068398E/nodejs/sections-clustering-electron/training_data_csv/%s.csv" % (filename), data, delimiter=",")


main()
