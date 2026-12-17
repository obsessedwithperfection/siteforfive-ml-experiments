import numpy as np
from numpy.linalg import eig

def similarity_test(A, B):
    # Compute eigenvalues and eigenvectors
    eigvals_A, eigvecs_A = eig(A)
    eigvals_B, eigvecs_B = eig(B)

    # Sort eigenvalues and corresponding eigenvectors
    idx_A = np.argsort(eigvals_A)
    idx_B = np.argsort(eigvals_B)

    sorted_eigvals_A = eigvals_A[idx_A]
    sorted_eigvecs_A = eigvecs_A[:, idx_A]

    sorted_eigvals_B = eigvals_B[idx_B]
    sorted_eigvecs_B = eigvecs_B[:, idx_B]

    # Compute eigenvalue distance
    eigval_distance = np.linalg.norm(sorted_eigvals_A - sorted_eigvals_B)

    # # Compute eigenvector similarity (sum of angles)
    # angles = np.arccos(np.clip(np.sum(sorted_eigvecs_A * sorted_eigvecs_B, axis=0) /
    #                         (np.linalg.norm(sorted_eigvecs_A, axis=0) * np.linalg.norm(sorted_eigvecs_B, axis=0)), -1.0, 1.0))
    # eigvec_similarity = np.sum(angles)

    # print(f"Eigenvalue Distance: {eigval_distance}")
    # print(f"Eigenvector Similarity (sum of angles): {eigvec_similarity}")

    return eigval_distance