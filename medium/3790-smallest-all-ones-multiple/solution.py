class Solution:
    def minAllOneMultiple(self, k: int) -> int:
        # a number ending in 1 is never divisible by 2 or 5
        if k % 2 == 0 or k % 5 == 0:
            return -1
        rem = 0
        # among k remainders one must repeat, and for such k the first repeat is 0
        for length in range(1, k + 1):
            rem = (rem * 10 + 1) % k
            if rem == 0:
                return length
        return -1
