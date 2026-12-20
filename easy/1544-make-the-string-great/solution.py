class Solution:
    def makeGood(self, s: str) -> str:
        stack = []
        for ch in s:
            # same letter, opposite case: their codes differ by exactly 32
            if stack and abs(ord(stack[-1]) - ord(ch)) == 32:
                stack.pop()
            else:
                stack.append(ch)
        return "".join(stack)
