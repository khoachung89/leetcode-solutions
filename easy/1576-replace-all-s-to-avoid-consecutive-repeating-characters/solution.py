class Solution:
    def modifyString(self, s: str) -> str:
        chars = list(s)
        n = len(chars)
        for i in range(n):
            if chars[i] == "?":
                for c in "abc":  # at most two neighbours, so one of three letters is free
                    if (i > 0 and chars[i - 1] == c) or (i + 1 < n and chars[i + 1] == c):
                        continue
                    chars[i] = c
                    break
        return "".join(chars)
