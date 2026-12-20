from typing import Optional, Tuple

Pair = Tuple[int, int]  # (value, minimum cost to flip that value)


class Solution:
    def minOperationsToFlip(self, expression: str) -> int:
        def combine(a: Pair, op: str, b: Pair) -> Pair:
            v1, c1 = a
            v2, c2 = b
            if op == '&':
                if v1 == 1 and v2 == 1:
                    return (1, min(c1, c2))  # turn either side to 0
                if v1 == 0 and v2 == 0:
                    return (0, min(c1, c2) + 1)  # one side to 1 and '&' to '|'
                return (0, 1)  # just change '&' to '|'
            if v1 == 0 and v2 == 0:
                return (0, min(c1, c2))  # turn either side to 1
            if v1 == 1 and v2 == 1:
                return (1, min(c1, c2) + 1)  # one side to 0 and '|' to '&'
            return (1, 1)  # just change '|' to '&'

        saved = []  # (cur, op) of the enclosing levels
        cur: Optional[Pair] = None
        op = ''
        for ch in expression:
            if ch == '0' or ch == '1':
                operand = (int(ch), 1)
                cur = operand if cur is None else combine(cur, op, operand)
            elif ch == '&' or ch == '|':
                op = ch
            elif ch == '(':
                saved.append((cur, op))
                cur, op = None, ''
            else:  # ')'
                operand = cur
                cur, op = saved.pop()
                cur = operand if cur is None else combine(cur, op, operand)
        return cur[1]
