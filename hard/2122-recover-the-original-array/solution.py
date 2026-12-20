from typing import List


class Solution:
    def recoverArray(self, nums: List[int]) -> List[int]:
        nums = sorted(nums)
        n = len(nums)
        tried = set()
        # the smallest value is always some arr[i] - k, so its partner nums[0] + 2k is one of the others
        for i in range(1, n):
            d = nums[i] - nums[0]  # candidate 2k
            if d == 0 or d % 2 or d in tried:
                continue
            tried.add(d)
            used = [False] * n
            arr = []
            j = 0
            ok = True
            for lo in range(n):
                if used[lo]:
                    continue
                # the smallest unused value must be a low; find its high lo + d (j only moves forward)
                j = max(j, lo + 1)
                while j < n and (used[j] or nums[j] - nums[lo] < d):
                    j += 1
                if j == n or nums[j] - nums[lo] != d:
                    ok = False
                    break
                used[j] = True
                arr.append(nums[lo] + d // 2)
                j += 1
            if ok:
                return arr
        return []
