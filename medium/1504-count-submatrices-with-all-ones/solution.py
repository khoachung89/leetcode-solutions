from typing import List


class Solution:
    def numSubmat(self, mat: List[List[int]]) -> int:
        cols = len(mat[0])
        h = [0] * cols  # h[j]: run of 1s ending at the current row in column j
        total = 0
        for row in mat:
            for j in range(cols):
                h[j] = h[j] + 1 if row[j] == 1 else 0
            # cnt[j]: all-ones submatrices whose bottom-right corner is (row, j)
            cnt = [0] * cols
            stack = []  # columns with strictly increasing heights
            for j in range(cols):
                while stack and h[stack[-1]] >= h[j]:
                    stack.pop()
                if stack:
                    p = stack[-1]
                    cnt[j] = cnt[p] + h[j] * (j - p)
                else:
                    cnt[j] = h[j] * (j + 1)
                stack.append(j)
                total += cnt[j]
        return total
