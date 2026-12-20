from typing import List


class Solution:
    def countFairPairs(self, nums: List[int], lower: int, upper: int) -> int:
        a = sorted(nums)

        def at_most(limit: int) -> int:
            # Pairs i < j with a[i] + a[j] <= limit, by two pointers on the sorted array.
            count, i, j = 0, 0, len(a) - 1
            while i < j:
                if a[i] + a[j] <= limit:
                    count += j - i  # a[i] pairs with every index in (i, j]
                    i += 1
                else:
                    j -= 1
            return count

        return at_most(upper) - at_most(lower - 1)
