from typing import List


class Solution:
    def validateCoupons(self, code: List[str], businessLine: List[str], isActive: List[bool]) -> List[str]:
        order = {"electronics": 0, "grocery": 1, "pharmacy": 2, "restaurant": 3}

        def good_code(c: str) -> bool:
            return len(c) > 0 and all(ch.isascii() and (ch.isalnum() or ch == "_") for ch in c)

        valid = [
            (order[line], c)
            for c, line, active in zip(code, businessLine, isActive)
            if active and line in order and good_code(c)
        ]
        valid.sort()
        return [c for _, c in valid]
