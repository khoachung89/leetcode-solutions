class Solution:
    def makeIntegerBeautiful(self, n: int, target: int) -> int:
        def digit_sum(x: int) -> int:
            s = 0
            while x:
                s += x % 10
                x //= 10
            return s

        x, p = n, 10
        while digit_sum(x) > target:
            x = (x // p + 1) * p  # zero out the lowest digits and carry one up
            p *= 10
        return x - n
