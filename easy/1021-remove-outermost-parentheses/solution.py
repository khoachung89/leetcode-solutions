class Solution:
    def removeOuterParentheses(self, s: str) -> str:
        out = []
        depth = 0
        for ch in s:
            if ch == "(":
                if depth > 0:  # not the opening bracket of a primitive
                    out.append(ch)
                depth += 1
            else:
                depth -= 1
                if depth > 0:  # not the closing bracket of a primitive
                    out.append(ch)
        return "".join(out)
