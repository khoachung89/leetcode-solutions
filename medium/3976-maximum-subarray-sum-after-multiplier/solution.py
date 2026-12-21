from typing import Callable, List


class Solution:
    def maxSubarraySum(self, nums: List[int], k: int) -> int:
        def best_with(f: Callable[[int], int]) -> int:
            # Kadane with three phases: before / inside / after the transformed segment.
            NEG = float("-inf")
            before = inside = after = NEG
            best = NEG
            for x in nums:
                new_inside = max(inside, before, 0) + f(x)  # continue, or start the segment here
                new_after = max(after, inside) + x
                before = max(before, 0) + x
                inside, after = new_inside, new_after
                best = max(best, inside, after)
            return best

        def divide(x: int) -> int:  # floor for positives, ceiling for negatives
            return x // k if x >= 0 else -((-x) // k)

        return max(best_with(lambda x: x * k), best_with(divide))
