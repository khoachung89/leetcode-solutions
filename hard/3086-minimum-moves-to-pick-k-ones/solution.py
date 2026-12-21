from typing import List


class Solution:
    def minimumMoves(self, nums: List[int], k: int, maxChanges: int) -> int:
        # ones next to Alice are the cheapest: a run of up to 3 consecutive ones
        # costs 0 (under her), 1, 1 (neighbours)
        near = run = 0
        for v in nums:
            run = run + 1 if v else 0
            near = max(near, min(run, 3))
        near = min(near, k)
        if near + maxChanges >= k:
            # every other one comes from a change: create next to Alice, swap in (2 moves)
            return max(near - 1, 0) + 2 * (k - near)

        # use every change (2 moves each); fetch the rest from real ones, cost = distance
        need = k - maxChanges
        pos = [i for i, v in enumerate(nums) if v]
        pre = [0]
        for p in pos:
            pre.append(pre[-1] + p)
        best = None
        for left in range(len(pos) - need + 1):
            right = left + need - 1
            mid = (left + right) // 2  # Alice stands at the median one
            cost = pos[mid] * (mid - left) - (pre[mid] - pre[left])
            cost += (pre[right + 1] - pre[mid + 1]) - pos[mid] * (right - mid)
            if best is None or cost < best:
                best = cost
        return best + 2 * maxChanges
