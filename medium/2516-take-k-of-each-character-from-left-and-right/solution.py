class Solution:
    def takeCharacters(self, s: str, k: int) -> int:
        total = [0, 0, 0]
        for ch in s:
            total[ord(ch) - 97] += 1
        if min(total) < k:
            return -1
        # Keep the longest middle window that leaves at least k of each letter outside.
        limit = [t - k for t in total]
        inside = [0, 0, 0]
        best = 0
        left = 0
        for right, ch in enumerate(s):
            c = ord(ch) - 97
            inside[c] += 1
            while inside[c] > limit[c]:
                inside[ord(s[left]) - 97] -= 1
                left += 1
            best = max(best, right - left + 1)
        return len(s) - best
