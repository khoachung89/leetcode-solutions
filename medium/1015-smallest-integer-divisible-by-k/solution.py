class Solution:
    def smallestRepunitDivByK(self, k: int) -> int:
        if k % 2 == 0 or k % 5 == 0:  # a number ending in 1 is never divisible by 2 or 5
            return -1
        remainder = 0
        for length in range(1, k + 1):  # only k remainders exist, so one of them repeats by then
            remainder = (remainder * 10 + 1) % k
            if remainder == 0:
                return length
        return -1
