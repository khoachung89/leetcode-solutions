from typing import List

MOD = 1_000_000_007


class Solution:
    def totalStrength(self, strength: List[int]) -> int:
        n = len(strength)
        # left[i]: previous index with a strictly smaller value (-1 if none)
        # right[i]: next index with a smaller-or-equal value (n if none)
        # so a subarray whose minimum repeats is credited to its rightmost minimum only
        left = [-1] * n
        right = [n] * n
        stack = []
        for i, x in enumerate(strength):
            while stack and strength[stack[-1]] >= x:
                right[stack.pop()] = i
            left[i] = stack[-1] if stack else -1
            stack.append(i)
        # pre[k] = sum of strength[0..k-1]; pp[k] = sum of pre[0..k-1]
        pre = [0] * (n + 1)
        for i, x in enumerate(strength):
            pre[i + 1] = (pre[i] + x) % MOD
        pp = [0] * (n + 2)
        for k in range(n + 1):
            pp[k + 1] = (pp[k] + pre[k]) % MOD
        total = 0
        for i, x in enumerate(strength):
            l, r = left[i], right[i]
            # sum over a in (l, i], b in [i, r) of (pre[b + 1] - pre[a])
            plus = (i - l) * (pp[r + 1] - pp[i + 1]) % MOD
            minus = (r - i) * (pp[i + 1] - pp[l + 1]) % MOD
            total = (total + x * ((plus - minus) % MOD)) % MOD
        return total
