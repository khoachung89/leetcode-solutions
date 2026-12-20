class Solution:
    def makeTheIntegerZero(self, num1: int, num2: int) -> int:
        for k in range(1, 61):
            x = num1 - k * num2  # must be a sum of exactly k powers of two
            if x < k:
                if num2 >= 0:
                    break  # x only shrinks from here while k grows
                continue
            if bin(x).count("1") <= k:
                return k
        return -1
