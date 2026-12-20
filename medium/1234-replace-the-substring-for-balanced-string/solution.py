class Solution:
    def balancedString(self, s: str) -> int:
        n = len(s)
        quota = n // 4
        count = {c: 0 for c in "QWER"}
        for c in s:
            count[c] += 1
        if all(v <= quota for v in count.values()):  # all <= n/4 summing to n means all equal
            return 0
        best = n
        left = 0
        for right, c in enumerate(s):
            count[c] -= 1  # s[right] joins the window (leaves the outside)
            # the window works when nothing outside it exceeds the quota
            while left < n and all(count[x] <= quota for x in "QWER"):
                best = min(best, right - left + 1)
                count[s[left]] += 1
                left += 1
        return best
