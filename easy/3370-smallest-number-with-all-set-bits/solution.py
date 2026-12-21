class Solution:
    def smallestNumber(self, n: int) -> int:
        x = 1
        while x < n:
            x = x * 2 + 1  # 1, 3, 7, 15, ...
        return x
