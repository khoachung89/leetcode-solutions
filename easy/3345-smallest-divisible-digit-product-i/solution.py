class Solution:
    def smallestNumber(self, n: int, t: int) -> int:
        x = n
        while True:
            prod, y = 1, x
            while y:
                prod *= y % 10
                y //= 10
            if prod % t == 0:
                return x
            x += 1
