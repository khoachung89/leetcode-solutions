from collections import deque
from typing import List

BITS = 15


class Solution:
    def maxXor(self, nums: List[int], k: int) -> int:
        n = len(nums)
        size = (n + 1) * (BITS + 1) + 1
        child = [[0] * size, [0] * size]
        cnt = [0] * size
        nodes = 1

        def update(x: int, d: int) -> None:
            nonlocal nodes
            v = 0
            for b in range(BITS - 1, -1, -1):
                bit = (x >> b) & 1
                if child[bit][v] == 0:
                    child[bit][v] = nodes
                    nodes += 1
                v = child[bit][v]
                cnt[v] += d

        def best_with(x: int) -> int:
            v, res = 0, 0
            for b in range(BITS - 1, -1, -1):
                want = ((x >> b) & 1) ^ 1
                w = child[want][v]
                if w and cnt[w] > 0:
                    res |= 1 << b
                    v = w
                else:
                    v = child[want ^ 1][v]
            return res

        prefix = [0] * (n + 1)
        for i, x in enumerate(nums):
            prefix[i + 1] = prefix[i] ^ x

        maxq, minq = deque(), deque()
        left = 0
        ans = 0
        for r, x in enumerate(nums):
            while maxq and nums[maxq[-1]] <= x:
                maxq.pop()
            maxq.append(r)
            while minq and nums[minq[-1]] >= x:
                minq.pop()
            minq.append(r)
            update(prefix[r], 1)  # start index r becomes available
            while nums[maxq[0]] - nums[minq[0]] > k:
                update(prefix[left], -1)
                left += 1
                if maxq[0] < left:
                    maxq.popleft()
                if minq[0] < left:
                    minq.popleft()
            ans = max(ans, best_with(prefix[r + 1]))
        return ans
