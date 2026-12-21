class Solution:
    def countKConstraintSubstrings(self, s: str, k: int) -> int:
        cnt = [0, 0]  # zeros and ones in the window s[left..right]
        left = 0
        total = 0
        for right, ch in enumerate(s):
            cnt[ord(ch) - 48] += 1
            while cnt[0] > k and cnt[1] > k:
                cnt[ord(s[left]) - 48] -= 1
                left += 1
            total += right - left + 1  # every start in left..right is valid
        return total
