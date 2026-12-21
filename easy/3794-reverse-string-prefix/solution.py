class Solution:
    def reversePrefix(self, s: str, k: int) -> str:
        chars = list(s)
        i, j = 0, k - 1
        # swap from both ends of the prefix toward the middle
        while i < j:
            chars[i], chars[j] = chars[j], chars[i]
            i += 1
            j -= 1
        return "".join(chars)
