from typing import List


class Solution:
    def minProcessingTime(self, processorTime: List[int], tasks: List[int]) -> int:
        procs = sorted(processorTime)           # earliest-free processor first
        jobs = sorted(tasks, reverse=True)      # longest tasks first
        # processor i gets jobs[4i..4i+3]; its finish time is set by jobs[4i]
        return max(p + jobs[4 * i] for i, p in enumerate(procs))
