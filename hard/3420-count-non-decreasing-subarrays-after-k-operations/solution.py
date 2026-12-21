from typing import List


class Solution:
    def countNonDecreasingSubarrays(self, nums: List[int], k: int) -> int:
        n = len(nums)
        # Deque of blocks [value, length] covering nums[l..r] from left to right;
        # every position in a block has that block's value as its prefix maximum.
        # Stored in two arrays with the front growing to the left from index n.
        bval = [0] * (2 * n + 1)
        blen = [0] * (2 * n + 1)
        head = tail = n  # blocks live in [head, tail)
        cost = 0  # increments needed to make nums[l..r] non-decreasing
        r = n - 1
        total = 0
        for l in range(n - 1, -1, -1):
            x = nums[l]
            size = 1
            # nums[l] becomes the prefix maximum of every block it dominates.
            while head < tail and bval[head] <= x:
                cost += (x - bval[head]) * blen[head]
                size += blen[head]
                head += 1
            head -= 1
            bval[head] = x
            blen[head] = size
            # Shrink from the right while the window costs too much.
            while cost > k:
                cost -= bval[tail - 1] - nums[r]
                blen[tail - 1] -= 1
                if blen[tail - 1] == 0:
                    tail -= 1
                r -= 1
            total += r - l + 1
        return total
