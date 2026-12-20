from typing import List


class Solution:
    def splitArraySameAverage(self, nums: List[int]) -> bool:
        n = len(nums)
        if n < 2:
            return False
        total = sum(nums)
        # Shift so the overall average is 0: a part has the same average iff its shifted sum is 0.
        vals = [x * n - total for x in nums]
        half = n // 2
        left, right = vals[:half], vals[half:]

        def subset_sums(arr: List[int]) -> List[int]:
            sums = [0] * (1 << len(arr))
            for mask in range(1, 1 << len(arr)):
                low = mask & -mask
                sums[mask] = sums[mask ^ low] + arr[low.bit_length() - 1]
            return sums

        ls, rs = subset_sums(left), subset_sums(right)
        full_left, full_right = (1 << len(left)) - 1, (1 << len(right)) - 1
        seen = set()
        for mask in range(1, full_left + 1):
            if ls[mask] == 0:
                return True  # a non-empty part of the left half alone
            if mask != full_left:
                seen.add(ls[mask])
        for mask in range(1, full_right + 1):
            if rs[mask] == 0:
                return True  # a non-empty part of the right half alone
            if mask != full_right and -rs[mask] in seen:
                return True  # one piece from each half, neither half taken whole
        return False
