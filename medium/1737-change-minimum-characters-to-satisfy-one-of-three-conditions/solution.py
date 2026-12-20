class Solution:
    def minCharacters(self, a: str, b: str) -> int:
        ca = [0] * 26
        cb = [0] * 26
        for ch in a:
            ca[ord(ch) - 97] += 1
        for ch in b:
            cb[ord(ch) - 97] += 1
        m, n = len(a), len(b)
        # condition 3: both strings become one single letter
        best = m + n - max(ca[c] + cb[c] for c in range(26))
        pa = pb = 0  # letters of a / b that are <= the split letter
        for i in range(25):  # split after letter i: one side <= i, the other > i
            pa += ca[i]
            pb += cb[i]
            # a strictly below b: a keeps letters <= i, b keeps letters > i
            best = min(best, (m - pa) + pb)
            # b strictly below a
            best = min(best, (n - pb) + pa)
        return best
