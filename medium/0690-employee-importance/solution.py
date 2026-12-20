from typing import List

from structures import Employee  # LeetCode defines Employee(id, importance, subordinates) itself


class Solution:
    def getImportance(self, employees: List["Employee"], id: int) -> int:
        by_id = {e.id: e for e in employees}
        total = 0
        stack = [id]  # iterative DFS over the subordinate tree
        while stack:
            e = by_id[stack.pop()]
            total += e.importance
            stack.extend(e.subordinates)
        return total
