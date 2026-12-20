from typing import List


class Solution:
    def removeInvalidParentheses(self, s: str) -> List[str]:
        # How many "(" and ")" must go: unmatched ")" while scanning, leftover "(" at the end.
        open_count = remove_right = 0
        for ch in s:
            if ch == "(":
                open_count += 1
            elif ch == ")":
                if open_count > 0:
                    open_count -= 1
                else:
                    remove_right += 1
        remove_left = open_count

        result = set()
        path = []

        def dfs(i: int, balance: int, rm_left: int, rm_right: int) -> None:
            if i == len(s):
                if balance == 0 and rm_left == 0 and rm_right == 0:
                    result.add("".join(path))
                return
            ch = s[i]
            # Option 1: drop this bracket if we still owe a removal of its kind.
            if ch == "(" and rm_left > 0:
                dfs(i + 1, balance, rm_left - 1, rm_right)
            if ch == ")" and rm_right > 0:
                dfs(i + 1, balance, rm_left, rm_right - 1)
            # Option 2: keep it (a ")" may only close an open "(").
            if ch == ")" and balance == 0:
                return
            path.append(ch)
            delta = 1 if ch == "(" else -1 if ch == ")" else 0
            dfs(i + 1, balance + delta, rm_left, rm_right)
            path.pop()

        dfs(0, 0, remove_left, remove_right)
        return list(result)
