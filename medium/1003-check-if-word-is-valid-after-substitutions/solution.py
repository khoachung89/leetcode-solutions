class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        for ch in s:
            if ch == "c":
                # A 'c' must close an "ab" that is still open on top of the stack.
                if len(stack) < 2 or stack[-1] != "b" or stack[-2] != "a":
                    return False
                stack.pop()
                stack.pop()
            else:
                stack.append(ch)
        return not stack
