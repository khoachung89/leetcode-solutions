from typing import List


class Solution:
    def countMatchingSubarrays(self, nums: List[int], pattern: List[int]) -> int:
        # text[i] = sign of the step from nums[i] to nums[i + 1]
        text = [(b > a) - (b < a) for a, b in zip(nums, nums[1:])]
        m = len(pattern)
        # KMP failure function of pattern
        fail = [0] * m
        j = 0
        for i in range(1, m):
            while j and pattern[i] != pattern[j]:
                j = fail[j - 1]
            if pattern[i] == pattern[j]:
                j += 1
            fail[i] = j
        count = j = 0
        for c in text:
            while j and c != pattern[j]:
                j = fail[j - 1]
            if c == pattern[j]:
                j += 1
            if j == m:
                count += 1
                j = fail[j - 1]
        return count
