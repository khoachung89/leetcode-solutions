from collections import Counter
from typing import List


class Solution:
    def isPossible(self, nums: List[int]) -> bool:
        left = Counter(nums)  # values not yet placed in any run
        ends = Counter()  # ends[v] = number of runs (length >= 3) whose last value is v
        for x in nums:
            if left[x] == 0:
                continue  # already used as part of a run started earlier
            left[x] -= 1
            if ends[x - 1] > 0:
                # Greedy: extend an existing run rather than start a new one.
                ends[x - 1] -= 1
                ends[x] += 1
            elif left[x + 1] > 0 and left[x + 2] > 0:
                # Start a new run x, x+1, x+2 right away so it is never too short.
                left[x + 1] -= 1
                left[x + 2] -= 1
                ends[x + 2] += 1
            else:
                return False
        return True
