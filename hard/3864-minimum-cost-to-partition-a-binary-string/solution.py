class Solution:
    def minCost(self, s: str, encCost: int, flatCost: int) -> int:
        n = len(s)
        ones = [0] * (n + 1)  # prefix counts of sensitive positions
        for i, ch in enumerate(s):
            ones[i + 1] = ones[i] + (ch == "1")

        def best(lo, length):
            x = ones[lo + length] - ones[lo]
            keep = flatCost if x == 0 else length * x * encCost
            if length % 2 == 1:
                return keep  # odd segments cannot be split
            half = length // 2
            return min(keep, best(lo, half) + best(lo + half, half))

        return best(0, n)
