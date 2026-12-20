class Solution:
    def reverseParentheses(self, s: str) -> str:
        n = len(s)
        pair = [0] * n  # index of the matching parenthesis
        stack = []
        for i, ch in enumerate(s):
            if ch == "(":
                stack.append(i)
            elif ch == ")":
                j = stack.pop()
                pair[i], pair[j] = j, i
        out = []
        i, step = 0, 1
        while i < n:
            if s[i] in "()":
                i = pair[i]  # jump to the partner and turn around
                step = -step
            else:
                out.append(s[i])
            i += step
        return "".join(out)
