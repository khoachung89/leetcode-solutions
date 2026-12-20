from collections import Counter
from typing import List


class Solution:
    def minimumOperations(self, nums: List[int]) -> int:
        def top_two(counter):
            # Two most frequent (value, count) pairs, padded with a dummy (value 0 never occurs).
            best = counter.most_common(2)
            while len(best) < 2:
                best.append((0, 0))
            return best

        (e1, ec1), (_, ec2) = top_two(Counter(nums[0::2]))
        (o1, oc1), (_, oc2) = top_two(Counter(nums[1::2]))
        n = len(nums)
        if e1 != o1:
            return n - ec1 - oc1
        # Same favourite value on both sides: one side must settle for its runner-up.
        return n - max(ec1 + oc2, ec2 + oc1)
