from typing import List


class Solution:
    def earliestFullBloom(self, plantTime: List[int], growTime: List[int]) -> int:
        # Plant the seeds that grow longest first.
        order = sorted(range(len(plantTime)), key=lambda i: -growTime[i])
        day = 0  # days spent planting so far
        bloom = 0
        for i in order:
            day += plantTime[i]
            bloom = max(bloom, day + growTime[i])
        return bloom
