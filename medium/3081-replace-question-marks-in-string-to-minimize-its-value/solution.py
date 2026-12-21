class Solution:
    def minimizeStringValue(self, s: str) -> str:
        count = [0] * 26
        for ch in s:
            if ch != "?":
                count[ord(ch) - 97] += 1
        picks = []
        for _ in range(s.count("?")):
            # the least used letter adds the least cost; ties go to the smaller letter
            c = min(range(26), key=lambda i: count[i])
            count[c] += 1
            picks.append(chr(97 + c))
        picks.sort()  # same cost in any order; sorted gives the smallest string
        out = list(s)
        p = 0
        for i, ch in enumerate(out):
            if ch == "?":
                out[i] = picks[p]
                p += 1
        return "".join(out)
