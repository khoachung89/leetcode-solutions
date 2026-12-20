from typing import List


class Solution:
    def numberOfBeams(self, bank: List[str]) -> int:
        total = 0
        prev = 0  # devices on the last row that had any
        for row in bank:
            cur = row.count("1")
            if cur:
                total += prev * cur  # every pair between consecutive non-empty rows
                prev = cur
        return total
