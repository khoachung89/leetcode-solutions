from typing import List

KEYS = {
    "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
    "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz",
}


class Solution:
    def letterCombinations(self, digits: str) -> List[str]:
        if not digits:
            return []
        result = []
        path = []

        def backtrack(i: int) -> None:
            if i == len(digits):
                result.append("".join(path))
                return
            for ch in KEYS[digits[i]]:
                path.append(ch)  # choose
                backtrack(i + 1)  # explore
                path.pop()  # undo
        backtrack(0)
        return result
