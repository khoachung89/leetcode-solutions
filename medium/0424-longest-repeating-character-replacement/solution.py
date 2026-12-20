class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        count = [0] * 26
        left = 0
        max_freq = 0  # highest count of one letter seen in any window so far
        for right, ch in enumerate(s):
            idx = ord(ch) - 65
            count[idx] += 1
            max_freq = max(max_freq, count[idx])
            # window needs more than k replacements: slide it (keeps its size)
            if right - left + 1 - max_freq > k:
                count[ord(s[left]) - 65] -= 1
                left += 1
        return len(s) - left
