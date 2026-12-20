from typing import List


class Solution:
    def finalValueAfterOperations(self, operations: List[str]) -> int:
        # every operation has its sign in the middle: "++X", "X++", "--X", "X--"
        return sum(1 if op[1] == "+" else -1 for op in operations)
