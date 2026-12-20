from typing import List


class Solution:
    def minOperations(self, logs: List[str]) -> int:
        depth = 0  # how far below the main folder we are
        for op in logs:
            if op == "../":
                depth = max(0, depth - 1)
            elif op != "./":
                depth += 1
        return depth
