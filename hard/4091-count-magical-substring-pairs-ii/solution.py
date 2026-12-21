class Solution:
    def countMagicalPairs(self, s: str) -> int:
        n = len(s)
        # right[st][d] = how many substrings starting at st have exactly d distinct letters.
        right = [None] * n
        firsts = []  # first occurrence of each letter at or after st, ascending
        for st in range(n - 1, -1, -1):
            c = s[st]
            firsts = [p for p in firsts if s[p] != c]
            firsts.insert(0, st)
            m = len(firsts)
            row = [0] * 27
            for d in range(1, m + 1):
                nxt = firsts[d] if d < m else n
                row[d] = nxt - firsts[d - 1]
            right[st] = row

        ans = 0
        lasts = []  # last occurrence of each letter at or before j, descending
        for j in range(n - 1):
            c = s[j]
            lasts = [p for p in lasts if s[p] != c]
            lasts.insert(0, j)
            m = len(lasts)
            row = right[j + 1]
            for d in range(1, m + 1):
                prv = lasts[d] if d < m else -1
                # starts i in (prv, lasts[d-1]] give exactly d distinct letters in s[i..j]
                ans += (lasts[d - 1] - prv) * row[d]
        return ans
