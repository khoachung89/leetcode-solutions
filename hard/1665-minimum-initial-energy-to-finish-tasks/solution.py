from typing import List


class Solution:
    def minimumEffort(self, tasks: List[List[int]]) -> int:
        # Do tasks with the largest slack (minimum - actual) first.
        # Build the answer backwards: process the task done LAST first.
        order = sorted(tasks, key=lambda t: t[1] - t[0])
        need = 0  # energy needed to finish the tasks processed so far
        for actual, minimum in order:
            need = max(need + actual, minimum)
        return need
