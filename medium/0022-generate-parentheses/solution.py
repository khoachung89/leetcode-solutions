from typing import List


class Solution:
    def generateParenthesis(self, n: int) -> List[str]:
        result = []
        path = []

        def backtrack(opened: int, closed: int) -> None:
            if len(path) == 2 * n:
                result.append("".join(path))
                return
            if opened < n:  # still have "(" to place
                path.append("(")
                backtrack(opened + 1, closed)
                path.pop()
            if closed < opened:  # a ")" must match an earlier "("
                path.append(")")
                backtrack(opened, closed + 1)
                path.pop()

        backtrack(0, 0)
        return result
