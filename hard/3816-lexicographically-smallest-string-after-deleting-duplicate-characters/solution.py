class Solution:
    def lexSmallestAfterDeletion(self, s: str) -> str:
        remaining = [0] * 26  # occurrences not yet read
        for ch in s:
            remaining[ord(ch) - 97] += 1
        in_stack = [0] * 26
        stack = []
        for ch in s:
            c = ord(ch) - 97
            remaining[c] -= 1
            # Drop a bigger letter on top if another copy of it survives (in the stack or later).
            while stack and stack[-1] > c and in_stack[stack[-1]] - 1 + remaining[stack[-1]] >= 1:
                in_stack[stack.pop()] -= 1
            stack.append(c)
            in_stack[c] += 1
        # A proper prefix is smaller: trim trailing letters that still have another copy.
        while stack and in_stack[stack[-1]] > 1:
            in_stack[stack.pop()] -= 1
        return "".join(chr(97 + c) for c in stack)
