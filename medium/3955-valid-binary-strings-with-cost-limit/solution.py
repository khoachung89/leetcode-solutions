from typing import List


class Solution:
    def generateValidStrings(self, n: int, k: int) -> List[str]:
        result = []
        chars = []

        def build(i: int, cost: int, prev_one: bool) -> None:
            if i == n:
                result.append("".join(chars))
                return
            chars.append("0")
            build(i + 1, cost, False)
            chars.pop()
            if not prev_one and cost + i <= k:
                chars.append("1")
                build(i + 1, cost + i, True)
                chars.pop()

        build(0, 0, False)
        return result
