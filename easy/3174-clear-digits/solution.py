class Solution:
    def clearDigits(self, s: str) -> str:
        stack = []
        for ch in s:
            if ch.isdigit():
                stack.pop()  # the digit cancels the closest letter to its left
            else:
                stack.append(ch)
        return "".join(stack)
