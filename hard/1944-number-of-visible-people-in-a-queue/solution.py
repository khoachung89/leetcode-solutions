from typing import List


class Solution:
    def canSeePersonsCount(self, heights: List[int]) -> List[int]:
        n = len(heights)
        ans = [0] * n
        stack = []  # heights to the right, strictly decreasing from bottom to top
        for i in range(n - 1, -1, -1):
            h = heights[i]
            seen = 0
            while stack and stack[-1] < h:
                stack.pop()       # shorter person: visible, and hidden for everyone further left
                seen += 1
            if stack:
                seen += 1         # the first taller person is visible too
            ans[i] = seen
            stack.append(h)
        return ans
