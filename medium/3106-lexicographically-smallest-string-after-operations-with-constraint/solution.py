class Solution:
    def getSmallestString(self, s: str, k: int) -> str:
        out = []
        for ch in s:
            c = ord(ch) - 97
            to_a = min(c, 26 - c)  # cyclic distance down to 'a' (or up through 'z')
            if k >= to_a:
                out.append("a")
                k -= to_a
            else:
                # not enough budget to reach 'a': spend it all moving down
                out.append(chr(97 + c - k))
                k = 0
        return "".join(out)
