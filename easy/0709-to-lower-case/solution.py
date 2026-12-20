class Solution:
    def toLowerCase(self, s: str) -> str:
        out = []
        for ch in s:
            if "A" <= ch <= "Z":
                ch = chr(ord(ch) + 32)  # 'a' - 'A' == 32 in ASCII
            out.append(ch)
        return "".join(out)
