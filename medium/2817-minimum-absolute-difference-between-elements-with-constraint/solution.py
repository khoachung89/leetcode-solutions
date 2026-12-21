from typing import List


class Solution:
    def minAbsoluteDifference(self, nums: List[int], x: int) -> int:
        if x == 0:
            return 0
        vals = sorted(set(nums))
        rank = {v: i + 1 for i, v in enumerate(vals)}  # 1-based ranks
        m = len(vals)
        tree = [0] * (m + 1)  # Fenwick tree: how many values of each rank are in the set
        log = 1 << m.bit_length()

        def add(i: int) -> None:
            while i <= m:
                tree[i] += 1
                i += i & -i

        def prefix(i: int) -> int:
            s = 0
            while i > 0:
                s += tree[i]
                i -= i & -i
            return s

        def kth(k: int) -> int:
            # Smallest rank whose prefix count reaches k (binary lifting).
            pos = 0
            step = log
            while step:
                if pos + step <= m and tree[pos + step] < k:
                    pos += step
                    k -= tree[pos]
                step >>= 1
            return pos + 1

        best = float("inf")
        size = 0
        for j in range(x, len(nums)):
            add(rank[nums[j - x]])  # every index <= j - x is now allowed
            size += 1
            r = rank[nums[j]]
            below = prefix(r)  # inserted values <= nums[j]
            if below > 0:
                best = min(best, nums[j] - vals[kth(below) - 1])
            if below < size:  # some inserted value is above nums[j]
                best = min(best, vals[kth(below + 1) - 1] - nums[j])
            if best == 0:
                break
        return best
