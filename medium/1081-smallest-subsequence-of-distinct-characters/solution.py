class Solution:
    def smallestSubsequence(self, s: str) -> str:
        last = {ch: i for i, ch in enumerate(s)}  # last index of each letter
        stack = []
        in_stack = set()
        for i, ch in enumerate(s):
            if ch in in_stack:
                continue
            # Pop a larger letter if it appears again later: we can take it then.
            while stack and stack[-1] > ch and last[stack[-1]] > i:
                in_stack.discard(stack.pop())
            stack.append(ch)
            in_stack.add(ch)
        return "".join(stack)
