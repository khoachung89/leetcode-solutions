from typing import List


class Solution:
    def maxRunTime(self, n: int, batteries: List[int]) -> int:
        batteries = sorted(batteries)
        total = sum(batteries)
        # A battery larger than the fair share can only power one computer the
        # whole time: give it a computer of its own and drop both.
        while batteries[-1] > total // n:
            total -= batteries.pop()
            n -= 1
        return total // n
