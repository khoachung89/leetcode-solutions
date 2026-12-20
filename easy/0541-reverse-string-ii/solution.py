class Solution:
    def reverseStr(self, s: str, k: int) -> str:
        chars = list(s)
        # Every block of 2k starts with k characters to reverse (fewer at the end).
        for start in range(0, len(chars), 2 * k):
            chars[start:start + k] = reversed(chars[start:start + k])
        return "".join(chars)
