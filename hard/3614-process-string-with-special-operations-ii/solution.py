class Solution:
    def processStr(self, s: str, k: int) -> str:
        # length of the result after each step (never built explicitly)
        lens = [0] * (len(s) + 1)
        cur = 0
        for i, ch in enumerate(s):
            if ch == "*":
                cur = max(cur - 1, 0)
            elif ch == "#":
                cur *= 2
            elif ch != "%":
                cur += 1
            lens[i + 1] = cur
        if k >= cur:
            return "."

        # walk backwards, translating position k into the position it came from
        for i in range(len(s) - 1, -1, -1):
            ch, before = s[i], lens[i]
            if ch == "#":
                if k >= before:
                    k -= before  # it sits in the copy
            elif ch == "%":
                k = before - 1 - k
            elif ch != "*":
                if k == before:
                    return ch  # this letter was appended exactly at position k
            # '*' only removed the last character, so k is unaffected
        return "."
