class Solution:
    def makeFancyString(self, s: str) -> str:
        out = []
        for ch in s:
            # skip a character that would make three equal in a row
            if len(out) >= 2 and out[-1] == ch and out[-2] == ch:
                continue
            out.append(ch)
        return "".join(out)
