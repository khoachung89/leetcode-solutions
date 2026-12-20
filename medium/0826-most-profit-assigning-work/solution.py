from typing import List


class Solution:
    def maxProfitAssignment(self, difficulty: List[int], profit: List[int], worker: List[int]) -> int:
        jobs = sorted(zip(difficulty, profit))
        total = 0
        best = 0  # best profit among jobs easy enough for the current worker
        j = 0
        for ability in sorted(worker):
            # Workers come in increasing ability, so the pointer only moves forward.
            while j < len(jobs) and jobs[j][0] <= ability:
                best = max(best, jobs[j][1])
                j += 1
            total += best
        return total
