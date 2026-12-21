class Solution:
    def lastNonEmptyString(self, s: str) -> str:
        count = [0] * 26
        last = [0] * 26
        for i, ch in enumerate(s):
            c = ord(ch) - 97
            count[c] += 1
            last[c] = i
        top = max(count)
        # letters with the top count survive the last round, in order of their last position
        keep = sorted((last[c], c) for c in range(26) if count[c] == top)
        return "".join(chr(97 + c) for _, c in keep)
