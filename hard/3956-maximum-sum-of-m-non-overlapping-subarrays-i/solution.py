from collections import deque
from typing import List


class Solution:
    def maximumSum(self, nums: List[int], m: int, l: int, r: int) -> int:
        n = len(nums)
        P = [0] * (n + 1)
        for i, x in enumerate(nums):
            P[i + 1] = P[i] + x

        # Best single subarray with length in [l, r].
        best_one = None
        dq = deque()
        for i in range(l, n + 1):
            t = i - l
            while dq and P[dq[-1]] >= P[t]:
                dq.pop()
            dq.append(t)
            while dq[0] < i - r:
                dq.popleft()
            s = P[i] - P[dq[0]]
            best_one = s if best_one is None else max(best_one, s)
        if best_one <= 0:
            return best_one  # adding more subarrays can only lower the sum

        # prev[i] = best total using at most j-1 subarrays inside nums[:i]
        prev = [0] * (n + 1)
        for _ in range(m):
            cur = [0] * (n + 1)
            dq = deque()
            for i in range(1, n + 1):
                cur[i] = cur[i - 1]
                t = i - l
                if t >= 0:
                    key = prev[t] - P[t]
                    while dq and prev[dq[-1]] - P[dq[-1]] <= key:
                        dq.pop()
                    dq.append(t)
                while dq and dq[0] < i - r:
                    dq.popleft()
                if dq:
                    cur[i] = max(cur[i], prev[dq[0]] - P[dq[0]] + P[i])
            prev = cur
        return prev[n]
