class Solution:
    def isMatch(self, s: str, p: str) -> bool:
        i = j = 0
        star = -1  # index of the last '*' seen in p
        mark = 0  # position in s where that '*' started matching
        while i < len(s):
            if j < len(p) and (p[j] == "?" or p[j] == s[i]):
                i += 1
                j += 1
            elif j < len(p) and p[j] == "*":
                star, mark = j, i  # let '*' match nothing for now
                j += 1
            elif star != -1:
                # Mismatch: let the last '*' swallow one more character and retry.
                mark += 1
                i, j = mark, star + 1
            else:
                return False
        # Only '*' may remain in the pattern.
        while j < len(p) and p[j] == "*":
            j += 1
        return j == len(p)
