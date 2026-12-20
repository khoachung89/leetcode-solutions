from typing import List


class Solution:
    def restoreIpAddresses(self, s: str) -> List[str]:
        result = []
        parts = []

        def backtrack(start: int) -> None:
            left = 4 - len(parts)  # parts still to place
            remaining = len(s) - start
            if left == 0:
                if remaining == 0:
                    result.append(".".join(parts))
                return
            if remaining < left or remaining > 3 * left:
                return  # every part needs 1 to 3 digits
            for length in range(1, 4):
                if start + length > len(s):
                    break
                piece = s[start:start + length]
                if (length > 1 and piece[0] == "0") or int(piece) > 255:
                    break  # longer pieces would be invalid too
                parts.append(piece)
                backtrack(start + length)
                parts.pop()

        backtrack(0)
        return result
