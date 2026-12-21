from typing import List


class Solution:
    def findMaximumLength(self, nums: List[int]) -> int:
        n = len(nums)
        pre = [0] * (n + 1)
        for i, v in enumerate(nums):
            pre[i + 1] = pre[i] + v
        # f[i]: most pieces for the prefix of length i; last[i]: the smallest
        # possible last piece sum among splits that reach f[i].
        f = [0] * (n + 1)
        last = [0] * (n + 1)
        # A split point j can be extended by the piece nums[j:i] when
        # pre[j] + last[j] <= pre[i]. Keep candidates whose key pre[j] + last[j]
        # strictly increases; the best one is the latest j that qualifies.
        q = [0] * (n + 1)
        head, tail = 0, 1  # q[head:tail] holds split points, q[0] = 0
        for i in range(1, n + 1):
            while tail - head > 1 and pre[q[head + 1]] + last[q[head + 1]] <= pre[i]:
                head += 1
            j = q[head]
            f[i] = f[j] + 1
            last[i] = pre[i] - pre[j]
            key = pre[i] + last[i]
            while tail > head and pre[q[tail - 1]] + last[q[tail - 1]] >= key:
                tail -= 1
            q[tail] = i
            tail += 1
        return f[n]
