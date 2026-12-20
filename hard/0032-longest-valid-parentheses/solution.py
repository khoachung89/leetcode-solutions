class Solution:
    def longestValidParentheses(self, s: str) -> int:
        # stack holds indices of unmatched '(' on top of the last unmatched ')' (start sentinel -1)
        stack = [-1]
        best = 0
        for i, ch in enumerate(s):
            if ch == "(":
                stack.append(i)
            else:
                stack.pop()
                if not stack:
                    stack.append(i)  # unmatched ')': new base for later runs
                else:
                    best = max(best, i - stack[-1])
        return best
