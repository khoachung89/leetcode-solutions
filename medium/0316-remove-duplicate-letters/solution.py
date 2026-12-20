class Solution:
    def removeDuplicateLetters(self, s: str) -> str:
        last = {ch: i for i, ch in enumerate(s)}  # last position of every letter
        stack = []
        in_stack = set()
        for i, ch in enumerate(s):
            if ch in in_stack:
                continue  # already placed at its best spot
            # Pop bigger letters that will appear again later: placing ch first is smaller.
            while stack and stack[-1] > ch and last[stack[-1]] > i:
                in_stack.discard(stack.pop())
            stack.append(ch)
            in_stack.add(ch)
        return "".join(stack)
