import tkinter as tk
from tkinter import ttk
from tkinter import font
from angleSimilarity import angleSimilarity
from cosineSimilarity import cosine_similarity
from matplotlib.backends.backend_tkagg import FigureCanvasTkAgg
from PIL import Image, ImageTk
import matplotlib.pyplot as plt
import numpy as np
import time
import os
import json
import random

from similaritytesting import similarity_test


filenames = []


def getScreenshotPath(filename):
    screenshotspath = "/home/anurag/python/myprogram/sections layout testing/screenshots/%s.png" % filename
    return screenshotspath


# def getDataPath(filename):
#     datapath = "/home/anurag/python/myprogram/sections testing/data/%s.html" % filename
#     return datapath


def getMatrixPath(filename):
    matrixpath = "/home/anurag/python/myprogram/sections layout testing/training_data_csv/%s.csv" % filename
    return matrixpath


for index, file_name in enumerate(os.listdir("/home/anurag/python/myprogram/sections testing/screenshots")):
    # Construct the full file path
    filename = file_name.split(".")[0]
    filenames.append(filename)
    # file_path = os.path.join(folder_path, file_name)
    # if (not contains(train)):
    #     training_data_arr.append(train)
    #     filenames.append(file_name)
    # if (index == 21):
    #     break


def getNewSize(image):
    new_width = 1000
    # Calculate the aspect ratio
    width_percent = (new_width / float(image.size[0]))
    new_height = int((float(image.size[1]) * float(width_percent)))
    return (new_width, new_height)


canvas = None
imglabel1 = None
imglabel2 = None
img1 = None
img2 = None
image1 = None
image2 = None
running = True

label3 = None
label4 = None


def calculateRelation(filename1, filename2):

    global label3, label4
    if label3 is not None or label4 is not None:
        label3.destroy()
        label4.destroy()

    matrix1 = np.genfromtxt(getMatrixPath(filename1), delimiter=',')
    matrix2 = np.genfromtxt(getMatrixPath(filename2), delimiter=',')


    # Trace of the matrix product
    # dotProduct = np.trace(np.dot(matrix1.T, matrix2))

    # Eigenvalue Distance: If this distance is small, the eigenvalues of the matrices are similar.
    eigen_distance = similarity_test(matrix1, matrix2)
    # similarity = cosine_similarity(matrix1, matrix2)
    # Eigenvector Similarity: If the sum of angles is small, the eigenvectors point in similar directions.
    angles = angleSimilarity(matrix1, matrix2)

    label_font = ('Helvetica', 20)  # Change 12 to adjust font size
    # label3 = ttk.Label(right_frame, text="Cosine similarity: %f" % (similarity),
    label3 = ttk.Label(right_frame, text="Eigen Distance: %f" % (eigen_distance),
                       foreground="white", background="#2c001e", font=label_font)
    label3.pack(padx=5, pady=5)  # Add padding around the label

    label4 = ttk.Label(right_frame, text="Eigen Angles: %f" % (angles),
                       foreground="white", background="#2c001e", font=label_font)
    label4.pack(padx=5, pady=5)  # Add padding around the label


def update_plot_and_labels():
    global canvas,  imglabel1, imglabel2, img1, img2, image1, image2,  running

    if running:
        if canvas is not None or imglabel1 is not None or imglabel2 is not None:
            canvas.destroy()
            imglabel1.destroy()
            imglabel2.destroy()
        randomfilename1 = filenames[random.randint(0, len(filenames)-1)]
        imgpath1 = getScreenshotPath(randomfilename1)
        image1 = Image.open(imgpath1)
        image1 = image1.resize(getNewSize(image1), Image.Resampling.LANCZOS)
        img1 = ImageTk.PhotoImage(image1)
        # Create a label to display the image
        imglabel1 = tk.Label(plot_frame, image=img1)
        imglabel1.pack()

        # Create a canvas for drawing the line
        canvas = tk.Canvas(plot_frame, width=2, height=10, background='white')
        canvas.pack(pady=0, fill=tk.X)
        # Draw the line
        canvas.create_line(0, 2, 100, 2, fill='white')

        randomfilename2 = filenames[random.randint(0, len(filenames)-1)]
        imgpath2 = getScreenshotPath(randomfilename2)
        image2 = Image.open(imgpath2)
        image2 = image2.resize(getNewSize(image2), Image.Resampling.LANCZOS)
        img2 = ImageTk.PhotoImage(image2)
        # Create a label to display the image
        imglabel2 = tk.Label(plot_frame, image=img2)
        imglabel2.pack()

        calculateRelation(randomfilename1, randomfilename2)

    # Schedule the next update after 1000 milliseconds (1 second)
    root.after(8000, update_plot_and_labels)


def updateRunning():
    global running
    running = not running
    runningStatus .config(
        text=f"Running Status: {'Running' if running else 'Stopped'}")


# Create the main Tkinter window
root = tk.Tk()
root.title("Sections Similarity Test")
root.configure(bg="#2c001e")

# Create a frame to contain the plot
# Load the image
plot_frame = ttk.Frame(root, width=1000)
plot_frame.pack(side=tk.LEFT, fill=tk.BOTH, expand=True)


# Create a style for the left frame
style = ttk.Style()
# Change background color here
style.configure('LeftFrame.TFrame', background='#2c001e')


# Adjust padding as needed
right_frame = ttk.Frame(root, style='LeftFrame.TFrame')
right_frame.pack(side=tk.RIGHT, fill=tk.BOTH, expand=True)

update_plot_and_labels()
# Create the button in the left frame

button = ttk.Button(right_frame, text="Stop", command=updateRunning)
button.pack(side=tk.BOTTOM, padx=5, pady=25)


runningStatus = ttk.Label(right_frame, text=f"Running Status: {'Running' if running else 'Stopped'}",
                          foreground="white", background="#2c001e", font=("Hevetica, 14"))
# Add padding around the label
runningStatus .pack(side=tk.BOTTOM, padx=5, pady=5)


root.mainloop()


# root.attributes('-fullscreen', True)
# Run the Tkinter main loop
