from typing import List


class Solution:
    def largestMultipleOfThree(self, digits: List[int]) -> str:
        count = [0] * 10
        for d in digits:
            count[d] += 1
        r = sum(digits) % 3

        def drop(mod: int, k: int) -> bool:
            # Remove the k smallest digits whose value % 3 == mod.
            for d in range(mod, 10, 3):
                while k and count[d]:
                    count[d] -= 1
                    k -= 1
            return k == 0

        if r and not drop(r, 1):
            # One digit of residue r is missing: drop two of residue 3 - r instead.
            drop(3 - r, 2)
        result = "".join(str(d) * count[d] for d in range(9, -1, -1))
        if result and result[0] == "0":
            return "0"
        return result
