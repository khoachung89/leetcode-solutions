class Solution:
    def numberOfSubstrings(self, s: str, k: int) -> int:
        n = len(s)
        cnt = [0] * 26
        ans = 0
        left = 0
        for right, ch in enumerate(s):
            c = ord(ch) - 97
            cnt[c] += 1
            # Only the letter just added can have reached k.
            while cnt[c] >= k:
                ans += n - right  # s[left..right] and every longer end all qualify
                cnt[ord(s[left]) - 97] -= 1
                left += 1
        return ans
