class Solution:
    def checkZeroOnes(self, s: str) -> bool:
        best = {"0": 0, "1": 0}
        run = 0
        for i, ch in enumerate(s):
            run = run + 1 if i > 0 and s[i - 1] == ch else 1
            if run > best[ch]:
                best[ch] = run
        return best["1"] > best["0"]
