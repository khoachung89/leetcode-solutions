class Solution:
    def minRemoveToMakeValid(self, s: str) -> str:
        chars = list(s)
        open_idx = []  # indexes of '(' still waiting for a partner
        for i, ch in enumerate(chars):
            if ch == "(":
                open_idx.append(i)
            elif ch == ")":
                if open_idx:
                    open_idx.pop()
                else:
                    chars[i] = ""  # ')' with nothing to close
        for i in open_idx:
            chars[i] = ""  # '(' never closed
        return "".join(chars)
