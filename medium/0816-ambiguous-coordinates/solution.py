from typing import List


class Solution:
    def ambiguousCoordinates(self, s: str) -> List[str]:
        def numbers(part: str) -> List[str]:
            # Every way to write the digit string `part` as a valid number.
            if len(part) == 1:
                return [part]
            if part[0] == "0" and part[-1] == "0":
                return []  # "00", "010": no valid form
            if part[0] == "0":
                return ["0." + part[1:]]  # only "0.xyz" works
            if part[-1] == "0":
                return [part]  # a decimal would end in 0
            return [part] + [part[:i] + "." + part[i:] for i in range(1, len(part))]

        digits = s[1:-1]
        result = []
        for cut in range(1, len(digits)):
            lefts = numbers(digits[:cut])
            rights = numbers(digits[cut:])
            for x in lefts:
                for y in rights:
                    result.append(f"({x}, {y})")
        return result
