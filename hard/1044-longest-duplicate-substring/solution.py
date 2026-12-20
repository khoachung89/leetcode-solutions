class Solution:
    def longestDupSubstring(self, s: str) -> str:
        n = len(s)
        MOD = 1_000_000_007
        BASE = 26
        codes = [ord(c) - 97 for c in s]

        def find(length: int) -> int:
            """Start of some substring of this length that occurs twice, or -1."""
            h = 0
            for i in range(length):
                h = (h * BASE + codes[i]) % MOD
            high = pow(BASE, length, MOD)  # weight of the char leaving the window
            seen = {h: [0]}
            for start in range(1, n - length + 1):
                h = (h * BASE + codes[start + length - 1] - codes[start - 1] * high) % MOD
                bucket = seen.get(h)
                if bucket is None:
                    seen[h] = [start]
                    continue
                window = s[start:start + length]
                for prev in bucket:  # same hash: confirm with a real comparison
                    if s[prev:prev + length] == window:
                        return start
                bucket.append(start)
            return -1

        lo, hi = 1, n - 1  # binary search the largest length that has a duplicate
        best_start, best_len = 0, 0
        while lo <= hi:
            mid = (lo + hi) // 2
            start = find(mid)
            if start >= 0:
                best_start, best_len = start, mid
                lo = mid + 1
            else:
                hi = mid - 1
        return s[best_start:best_start + best_len]
