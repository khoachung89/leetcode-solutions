class Solution:
    def smallestPalindrome(self, s: str) -> str:
        n = len(s)
        cnt = [0] * 26
        for ch in s[: n // 2]:  # the first half holds half of every letter
            cnt[ord(ch) - 97] += 1
        half = "".join(chr(97 + c) * cnt[c] for c in range(26))
        mid = s[n // 2] if n % 2 else ""
        return half + mid + half[::-1]
