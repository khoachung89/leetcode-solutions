class Solution:
    def minOperations(self, s: str, k: int) -> int:
        n = len(s)
        z = s.count("0")
        if z == 0:
            return 0
        # if any number of operations works, one at most n + 2 does
        for m in range(1, n + 3):
            total = m * k  # flips spent
            if total < z or (total - z) % 2:
                continue
            # zeros need an odd count, ones an even count, each at most m
            if m % 2:
                cap = z * m + (n - z) * (m - 1)
            else:
                cap = z * (m - 1) + (n - z) * m
            if total <= cap:
                return m
        return -1
