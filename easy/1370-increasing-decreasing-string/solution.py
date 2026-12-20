class Solution:
    def sortString(self, s: str) -> str:
        count = [0] * 26
        for ch in s:
            count[ord(ch) - 97] += 1
        out = []
        # Alternate an upward sweep a..z and a downward sweep z..a,
        # taking one copy of every letter that still has copies left.
        while len(out) < len(s):
            for order in (range(26), range(25, -1, -1)):
                for i in order:
                    if count[i]:
                        count[i] -= 1
                        out.append(chr(97 + i))
        return "".join(out)
