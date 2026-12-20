from typing import List


class Solution:
    def minMoves(self, nums: List[int], k: int) -> int:
        # q[i] = (position of the i-th one) - i. Packing ones i..i+k-1 together
        # costs sum |q[j] - median| over that window, so slide a window over q.
        q = []
        for pos, v in enumerate(nums):
            if v == 1:
                q.append(pos - len(q))
        m = len(q)
        pre = [0] * (m + 1)
        for i, v in enumerate(q):
            pre[i + 1] = pre[i] + v
        best = None
        for left in range(m - k + 1):
            right = left + k - 1
            mid = left + k // 2
            med = q[mid]
            cost = med * (mid - left) - (pre[mid] - pre[left])
            cost += (pre[right + 1] - pre[mid + 1]) - med * (right - mid)
            if best is None or cost < best:
                best = cost
        return best
