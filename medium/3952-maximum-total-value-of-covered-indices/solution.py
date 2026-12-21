from typing import List


class Solution:
    def maxTotal(self, nums: List[int], s: str) -> int:
        n = len(nums)
        total = 0
        i = 0
        while i < n:
            if s[i] != "1":
                i += 1
                continue
            j = i
            while j + 1 < n and s[j + 1] == "1":
                j += 1
            # Block of tokens at i..j. Each token stays or steps left once.
            lo = i - 1 if i > 0 else i
            window = nums[lo:j + 1]
            total += sum(window)
            if i > 0:
                total -= min(window)  # one index of i-1..j stays empty
            i = j + 1
        return total
