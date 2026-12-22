import string
import numpy as np



def textEncoding(trainingData):
    samples = []
    
    
    for dataIndex, obj in enumerate(trainingData):
        samples.append(obj["text"])
        
    
    characters = string.printable  # All printable ASCII characters.
    token_index = dict(zip(characters, range(1, len(characters) + 1)))


    # This is not the max length. It should be different.

    max_length = 50
    results = np.zeros((len(samples), max_length, max(token_index.values()) + 1))
    for i, sample in enumerate(samples):
        for j, character in enumerate(sample[:max_length]):
            index = token_index.get(character)
            results[i, j, index] = 1.
            
            

    for index, obj in enumerate(results):
        np.savetxt(
                "/mnt/74E0686FE068398E/nodejs/sections-clustering-electron/training_data_csv/matrix-%d.csv" %  index, obj, delimiter=",")        
            

    print(results.shape)