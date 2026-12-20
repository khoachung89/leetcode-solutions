from typing import List


class Solution:
    def sortJumbled(self, mapping: List[int], nums: List[int]) -> List[int]:
        def mapped(x: int) -> int:
            if x == 0:
                return mapping[0]
            value, place = 0, 1
            while x > 0:  # rebuild the number digit by digit, lowest first
                value += mapping[x % 10] * place
                place *= 10
                x //= 10
            return value

        # Compute each key once; sorted() is stable, so ties keep input order.
        keys = [mapped(x) for x in nums]
        order = sorted(range(len(nums)), key=lambda i: keys[i])
        return [nums[i] for i in order]
