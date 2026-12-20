from typing import List


class Solution:
    def countStudents(self, students: List[int], sandwiches: List[int]) -> int:
        # The queue order does not matter: only how many students want each kind.
        count = [0, 0]
        for s in students:
            count[s] += 1
        for i, kind in enumerate(sandwiches):
            if count[kind] == 0:
                return len(sandwiches) - i  # nobody left wants the top sandwich
            count[kind] -= 1
        return 0
