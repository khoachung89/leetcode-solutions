class Solution:
    def decodeAtIndex(self, s: str, k: int) -> str:
        # Forward pass: length of the decoded prefix, stopping once it reaches k
        # (so the length never grows past 9 * k).
        size = 0
        end = 0
        for end, c in enumerate(s):
            size = size * int(c) if c.isdigit() else size + 1
            if size >= k:
                break
        # Backward pass: undo each step, folding k into the shorter prefix.
        for i in range(end, -1, -1):
            c = s[i]
            k %= size
            if k == 0 and c.isalpha():
                return c  # k pointed at the last letter of the current prefix
            if c.isdigit():
                size //= int(c)
            else:
                size -= 1
        return ""
