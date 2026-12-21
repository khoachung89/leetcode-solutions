from typing import List


class Solution:
    def stableMountains(self, height: List[int], threshold: int) -> List[int]:
        # mountain i is stable when the one just before it is above the threshold
        return [i for i in range(1, len(height)) if height[i - 1] > threshold]
