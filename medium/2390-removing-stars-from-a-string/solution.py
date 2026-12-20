class Solution:
    def removeStars(self, s: str) -> str:
        stack = []
        for ch in s:
            if ch == "*":
                stack.pop()  # the star removes the closest kept character on its left
            else:
                stack.append(ch)
        return "".join(stack)
