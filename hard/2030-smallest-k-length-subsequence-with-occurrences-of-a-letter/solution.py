class Solution:
    def smallestSubsequence(self, s: str, k: int, letter: str, repetition: int) -> str:
        n = len(s)
        remaining = s.count(letter)  # copies of `letter` not yet scanned
        stack = []
        in_stack = 0  # copies of `letter` currently on the stack
        for i, c in enumerate(s):
            # Pop a larger top while we can still fill k characters and keep enough letters.
            while (stack and stack[-1] > c
                   and len(stack) - 1 + (n - i) >= k
                   and (stack[-1] != letter or in_stack - 1 + remaining >= repetition)):
                if stack.pop() == letter:
                    in_stack -= 1
            if len(stack) < k:
                if c == letter:
                    stack.append(c)
                    in_stack += 1
                elif k - len(stack) > repetition - in_stack:
                    # Only take a non-letter if room is left for the letters still needed.
                    stack.append(c)
            if c == letter:
                remaining -= 1
        return "".join(stack)
