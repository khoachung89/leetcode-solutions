from typing import List


class Solution:
    def getConcatenation(self, nums: List[int]) -> List[int]:
        # The answer is nums followed by a second copy of nums.
        return nums + nums
