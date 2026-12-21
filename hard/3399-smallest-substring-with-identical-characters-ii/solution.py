class Solution:
    def minLength(self, s: str, numOps: int) -> int:
        n = len(s)
        # runs of equal characters
        runs = []
        i = 0
        while i < n:
            j = i
            while j < n and s[j] == s[i]:
                j += 1
            runs.append(j - i)
            i = j

        def feasible(m: int) -> bool:
            if m == 1:
                # the string must alternate; compare with "0101..." and with "1010..."
                diff = sum(1 for idx, ch in enumerate(s) if int(ch) != idx % 2)
                return min(diff, n - diff) <= numOps
            # a run of length L needs L // (m + 1) flips to break it into pieces of at most m
            return sum(length // (m + 1) for length in runs) <= numOps

        lo, hi = 1, n
        while lo < hi:
            mid = (lo + hi) // 2
            if feasible(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo
