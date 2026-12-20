from typing import List


class Solution:
    def trimMean(self, arr: List[int]) -> float:
        values = sorted(arr)
        cut = len(values) // 20  # 5% of the length; the length is a multiple of 20
        kept = values[cut : len(values) - cut]
        return sum(kept) / len(kept)
