from typing import List


class Solution:
    def findRotation(self, mat: List[List[int]], target: List[List[int]]) -> bool:
        n = len(mat)
        # ok[r] stays True while rotation by r * 90 degrees clockwise still matches.
        ok = [True] * 4
        for i in range(n):
            for j in range(n):
                t = target[i][j]
                if mat[i][j] != t:
                    ok[0] = False
                if mat[n - 1 - j][i] != t:  # 90 degrees
                    ok[1] = False
                if mat[n - 1 - i][n - 1 - j] != t:  # 180 degrees
                    ok[2] = False
                if mat[j][n - 1 - i] != t:  # 270 degrees
                    ok[3] = False
        return any(ok)
