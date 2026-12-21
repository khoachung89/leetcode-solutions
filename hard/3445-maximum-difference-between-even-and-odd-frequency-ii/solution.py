class Solution:
    def maxDifference(self, s: str, k: int) -> int:
        n = len(s)
        INF = float("inf")
        ans = -INF
        for a in "01234":
            for b in "01234":
                if a == b:
                    continue
                # best[pa][pb]: smallest (countA - countB) over usable left prefixes
                # whose counts of a and b have parities pa and pb
                best = [[INF, INF], [INF, INF]]
                ca = cb = 0  # counts in s[0..right]
                la = lb = 0  # counts in s[0..left]
                left = -1
                for right in range(n):
                    if s[right] == a:
                        ca += 1
                    elif s[right] == b:
                        cb += 1
                    # a left prefix is usable once the window is long enough and holds b at least twice
                    while right - left >= k and cb - lb >= 2:
                        if la - lb < best[la & 1][lb & 1]:
                            best[la & 1][lb & 1] = la - lb
                        left += 1
                        if s[left] == a:
                            la += 1
                        elif s[left] == b:
                            lb += 1
                    cand = best[(ca & 1) ^ 1][cb & 1]
                    if cand != INF and ca - cb - cand > ans:
                        ans = ca - cb - cand
        return ans
