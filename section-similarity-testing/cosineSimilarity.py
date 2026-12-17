import tkinter as tk
from tkinter import ttk
from tkinter import font
from matplotlib.backends.backend_tkagg import FigureCanvasTkAgg
from PIL import Image, ImageTk
import matplotlib.pyplot as plt
import numpy as np
import time
import os
import random


def cosine_similarity(matrix1, matrix2):
    # Calculate dot product of the two matrices
    dot_product = np.dot(matrix1.flatten(), matrix2.flatten())
    
    # Calculate magnitudes of each matrix
    norm_matrix1 = np.linalg.norm(matrix1)
    norm_matrix2 = np.linalg.norm(matrix2)
    
    # Calculate cosine similarity
    similarity = dot_product / (norm_matrix1 * norm_matrix2)
    
    return similarity
