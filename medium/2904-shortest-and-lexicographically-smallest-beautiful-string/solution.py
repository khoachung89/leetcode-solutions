class Solution:
    def shortestBeautifulSubstring(self, s: str, k: int) -> str:
        best = ""
        ones = 0
        left = 0
        for right, ch in enumerate(s):
            ones += ch == "1"
            # drop extra ones, then leading zeros, so the window is minimal
            while ones > k or (left <= right and s[left] == "0"):
                ones -= s[left] == "1"
                left += 1
            if ones == k:
                cand = s[left:right + 1]
                if not best or len(cand) < len(best) or (len(cand) == len(best) and cand < best):
                    best = cand
        return best
