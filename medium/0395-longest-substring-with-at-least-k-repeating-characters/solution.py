class Solution:
    def longestSubstring(self, s: str, k: int) -> int:
        def solve(lo: int, hi: int) -> int:
            # Longest valid substring inside s[lo:hi].
            if hi - lo < k:
                return 0
            count = [0] * 26
            for i in range(lo, hi):
                count[ord(s[i]) - 97] += 1
            best = 0
            start = lo
            split = False
            for i in range(lo, hi):
                # A letter that occurs fewer than k times here can never be inside
                # an answer, so it cuts the range into independent pieces.
                if count[ord(s[i]) - 97] < k:
                    split = True
                    best = max(best, solve(start, i))
                    start = i + 1
            if not split:
                return hi - lo
            return max(best, solve(start, hi))

        return solve(0, len(s))
