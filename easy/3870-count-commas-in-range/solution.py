class Solution:
    def countCommas(self, n: int) -> int:
        # every number >= 10^3 has a first comma, every number >= 10^6 a second one, ...
        total = 0
        threshold = 1000
        while threshold <= n:
            total += n - threshold + 1
            threshold *= 1000
        return total
