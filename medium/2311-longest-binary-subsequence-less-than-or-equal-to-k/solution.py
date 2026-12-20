class Solution:
    def longestSubsequence(self, s: str, k: int) -> int:
        length = 0  # characters kept so far, which is also the bit position of the next kept one
        value = 0   # value of the kept characters
        for ch in reversed(s):
            if ch == "0":
                length += 1  # a zero never raises the value
            elif length < 30 and value + (1 << length) <= k:  # k < 2^30
                value += 1 << length
                length += 1
        return length
