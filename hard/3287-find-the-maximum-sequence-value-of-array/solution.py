from typing import List


class Solution:
    def maxValue(self, nums: List[int], k: int) -> int:
        n = len(nums)

        def reachable(seq):
            # out[i] = set of OR values of k elements picked from seq[0..i]
            dp = [set() for _ in range(k + 1)]
            dp[0].add(0)
            out = []
            for i, x in enumerate(seq):
                for j in range(min(i + 1, k), 0, -1):
                    if dp[j - 1]:
                        dp[j] |= {v | x for v in dp[j - 1]}
                out.append(set(dp[k]))
            return out

        pre = reachable(nums)
        suf = reachable(nums[::-1])[::-1]
        best = 0
        for i in range(k - 1, n - k):
            left, right = pre[i], suf[i + 1]
            if not left or not right:
                continue
            for a in left:
                for b in right:
                    if a ^ b > best:
                        best = a ^ b
        return best
