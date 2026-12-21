class Solution:
    def maxProduct(self, n: int) -> int:
        best = second = 0  # two largest digits seen so far
        while n > 0:
            d = n % 10
            n //= 10
            if d >= best:
                best, second = d, best
            elif d > second:
                second = d
        return best * second
