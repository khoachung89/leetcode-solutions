class Solution:
    def numWays(self, s: str) -> int:
        MOD = 10**9 + 7
        n = len(s)
        ones = [i for i, ch in enumerate(s) if ch == "1"]
        total = len(ones)
        if total == 0:
            # choose 2 of the n - 1 gaps between characters
            return (n - 1) * (n - 2) // 2 % MOD
        if total % 3 != 0:
            return 0
        k = total // 3
        # the first cut lies between the k-th and (k+1)-th one, the second between the 2k-th and (2k+1)-th
        first = ones[k] - ones[k - 1]
        second = ones[2 * k] - ones[2 * k - 1]
        return first * second % MOD
