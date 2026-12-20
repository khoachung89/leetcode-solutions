class Solution:
    def beautySum(self, s: str) -> int:
        n = len(s)
        total = 0
        for i in range(n):
            cnt = [0] * 26
            for j in range(i, n):
                cnt[ord(s[j]) - 97] += 1
                hi, lo = 0, n + 1
                for c in cnt:
                    if c:
                        hi = max(hi, c)
                        lo = min(lo, c)
                total += hi - lo  # beauty of s[i..j]
        return total
