from typing import List


class Solution:
    def average(self, salary: List[int]) -> float:
        total, lo, hi = 0, salary[0], salary[0]
        for s in salary:
            total += s
            lo = min(lo, s)
            hi = max(hi, s)
        return (total - lo - hi) / (len(salary) - 2)
