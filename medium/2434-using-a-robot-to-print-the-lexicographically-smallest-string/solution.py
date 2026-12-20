class Solution:
    def robotWithString(self, s: str) -> str:
        n = len(s)
        # suffix_min[i] = smallest character in s[i:]; '{' (after 'z') for the empty suffix.
        suffix_min = ["{"] * (n + 1)
        for i in range(n - 1, -1, -1):
            suffix_min[i] = min(s[i], suffix_min[i + 1])
        stack, out = [], []
        for i, ch in enumerate(s):
            stack.append(ch)
            # Write the top while nothing still unread is smaller than it.
            while stack and stack[-1] <= suffix_min[i + 1]:
                out.append(stack.pop())
        return "".join(out)
