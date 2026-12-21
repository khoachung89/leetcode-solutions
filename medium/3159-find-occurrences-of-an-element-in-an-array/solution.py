from typing import List


class Solution:
    def occurrencesOfElement(self, nums: List[int], queries: List[int], x: int) -> List[int]:
        positions = [i for i, v in enumerate(nums) if v == x]
        return [positions[q - 1] if q <= len(positions) else -1 for q in queries]
