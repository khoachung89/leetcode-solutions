from typing import List


class Solution:
    def addOperators(self, num: str, target: int) -> List[str]:
        result = []
        n = len(num)

        def backtrack(i: int, expr: str, value: int, last: int) -> None:
            # value: value of expr so far; last: the last term added (signed), kept so
            # that a '*' can undo it and multiply it instead.
            if i == n:
                if value == target:
                    result.append(expr)
                return
            for j in range(i, n):
                if j > i and num[i] == "0":
                    break  # a multi-digit operand may not start with 0
                text = num[i:j + 1]
                cur = int(text)
                if i == 0:
                    backtrack(j + 1, text, cur, cur)
                else:
                    backtrack(j + 1, expr + "+" + text, value + cur, cur)
                    backtrack(j + 1, expr + "-" + text, value - cur, -cur)
                    backtrack(j + 1, expr + "*" + text, value - last + last * cur, last * cur)

        backtrack(0, "", 0, 0)
        return result
