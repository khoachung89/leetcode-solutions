from typing import List


class Solution:
    def minimumCost(self, nums: List[int], k: int, dist: int) -> int:
        n = len(nums)
        m = n - 1  # candidates are indexes 1..n-1
        idx = sorted(range(1, n), key=lambda i: (nums[i], i))
        rank = [0] * n
        for r, i in enumerate(idx, 1):
            rank[i] = r
        cnt = [0] * (m + 1)
        tot = [0] * (m + 1)

        def update(i: int, sign: int) -> None:
            r = rank[i]
            while r <= m:
                cnt[r] += sign
                tot[r] += sign * nums[i]
                r += r & -r

        log = 1
        while log * 2 <= m:
            log *= 2

        def smallest_sum(t: int) -> int:
            # sum of the t smallest values in the window (ranks are unique)
            pos, acc, step = 0, 0, log
            while step:
                if pos + step <= m and cnt[pos + step] < t:
                    pos += step
                    t -= cnt[pos]
                    acc += tot[pos]
                step >>= 1
            return acc + nums[idx[pos]]  # the element of rank pos + 1

        need = k - 1
        for i in range(1, min(dist + 1, m) + 1):
            update(i, 1)
        best = smallest_sum(need)
        for start in range(2, n - dist):
            update(start - 1, -1)
            update(start + dist, 1)
            best = min(best, smallest_sum(need))
        return nums[0] + best
