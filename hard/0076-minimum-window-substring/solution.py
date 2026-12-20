class Solution:
    def minWindow(self, s: str, t: str) -> str:
        need = [0] * 128  # how many more of each character the window still needs (negative = surplus)
        for c in t:
            need[ord(c)] += 1
        missing = len(t)  # characters of t not yet covered by the window
        best_start, best_len = 0, len(s) + 1
        left = 0
        for right, c in enumerate(s):
            code = ord(c)
            if need[code] > 0:
                missing -= 1
            need[code] -= 1
            if missing == 0:
                # drop surplus characters from the left; the window stays valid
                while need[ord(s[left])] < 0:
                    need[ord(s[left])] += 1
                    left += 1
                if right - left + 1 < best_len:
                    best_start, best_len = left, right - left + 1
                # give up the leftmost needed character and look for the next window
                need[ord(s[left])] += 1
                missing += 1
                left += 1
        return "" if best_len > len(s) else s[best_start:best_start + best_len]
