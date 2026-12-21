from typing import List


class Solution:
    def maximumMEX(self, nums: List[int]) -> List[int]:
        n = len(nums)
        limit = n + 1  # a MEX never exceeds n, so larger values never matter
        # suf[i]: MEX of nums[i:] (it only grows as the suffix gets longer)
        present = [False] * (limit + 1)
        suf = [0] * n
        mex = 0
        for i in range(n - 1, -1, -1):
            if nums[i] <= limit:
                present[nums[i]] = True
            while present[mex]:
                mex += 1
            suf[i] = mex
        res = []
        stamp = [-1] * (limit + 1)  # stamp[v] == start of the current chunk -> v already seen
        i = 0
        while i < n:
            target = suf[i]  # the best first value: MEX of everything that is left
            if target == 0:  # no 0 left: every chunk gives 0, so make as many chunks as possible
                res.append(0)
                i += 1
                continue
            start, need = i, target
            while need:  # shortest prefix that already contains 0..target-1
                v = nums[i]
                if v < target and stamp[v] != start:
                    stamp[v] = start
                    need -= 1
                i += 1
            res.append(target)
        return res
