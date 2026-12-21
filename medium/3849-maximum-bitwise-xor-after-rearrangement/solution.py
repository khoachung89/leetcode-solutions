class Solution:
    def maximumXor(self, s: str, t: str) -> str:
        ones = t.count("1")
        zeros = len(t) - ones
        out = []
        for c in s:
            if c == "0":
                if ones:
                    ones -= 1
                    out.append("1")
                else:
                    zeros -= 1
                    out.append("0")
            else:
                if zeros:
                    zeros -= 1
                    out.append("1")
                else:
                    ones -= 1
                    out.append("0")
        return "".join(out)
