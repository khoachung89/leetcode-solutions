from collections import defaultdict
from typing import List


class Solution:
    def maxEqualFreq(self, nums: List[int]) -> int:
        count = defaultdict(int)       # value -> how often it appears in the prefix
        freq_count = defaultdict(int)  # frequency -> how many values have it
        max_freq = 0
        best = 0
        for i, x in enumerate(nums):
            old = count[x]
            if old > 0:
                freq_count[old] -= 1
            count[x] = old + 1
            freq_count[old + 1] += 1
            max_freq = max(max_freq, old + 1)

            length = i + 1
            if (
                max_freq == 1  # every value once: drop any one
                or freq_count[max_freq] * max_freq + 1 == length  # one extra value seen once
                or freq_count[max_freq - 1] * (max_freq - 1) + max_freq == length  # one value one too many
            ):
                best = length
        return best
