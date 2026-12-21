from typing import List


class Solution:
    def areSimilar(self, mat: List[List[int]], k: int) -> bool:
        # Shifting a row by k (left or right) leaves it unchanged exactly when
        # every element equals the one k places further along, cyclically.
        n = len(mat[0])
        k %= n
        for row in mat:
            for j in range(n):
                if row[j] != row[(j + k) % n]:
                    return False
        return True
