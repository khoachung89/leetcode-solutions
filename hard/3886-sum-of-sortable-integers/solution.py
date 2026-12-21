from typing import List


class Solution:
    def sortableIntegers(self, nums: List[int]) -> int:
        n = len(nums)
        # nxt[i] = first index j >= i with nums[j] > nums[j + 1] (a descent), or n
        nxt = [n] * (n + 1)
        for i in range(n - 2, -1, -1):
            nxt[i] = i if nums[i] > nums[i + 1] else nxt[i + 1]
        total = 0
        for k in range(1, n + 1):
            if n % k:
                continue
            ok = True
            prev_max = None
            for s in range(0, n, k):
                e = s + k - 1  # last index of the block
                t = nxt[s]
                if t >= e:  # no descent inside: already sorted
                    lo, hi = nums[s], nums[e]
                else:
                    # one descent allowed, and the block must wrap around
                    if nxt[t + 1] < e or nums[e] > nums[s]:
                        ok = False
                        break
                    lo, hi = nums[t + 1], nums[t]
                if prev_max is not None and prev_max > lo:
                    ok = False
                    break
                prev_max = hi
            if ok:
                total += k
        return total
