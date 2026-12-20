from typing import List


class Solution:
    def maxArea(self, height: List[int]) -> int:
        left, right = 0, len(height) - 1
        best = 0
        while left < right:
            # Water level is limited by the shorter wall.
            best = max(best, (right - left) * min(height[left], height[right]))
            # Moving the taller wall can never help, so move the shorter one.
            if height[left] < height[right]:
                left += 1
            else:
                right -= 1
        return best
