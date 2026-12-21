class Solution:
    def maxOperations(self, s: str) -> int:
        ones = res = 0
        for i, c in enumerate(s):
            if c == "1":
                ones += 1
            elif i > 0 and s[i - 1] == "1":
                # a new block of zeros: every one seen so far must jump over it once
                res += ones
        return res
