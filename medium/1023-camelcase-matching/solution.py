from typing import List


class Solution:
    def camelMatch(self, queries: List[str], pattern: str) -> List[bool]:
        def matches(q: str) -> bool:
            j = 0  # next pattern character to find
            for ch in q:
                if j < len(pattern) and ch == pattern[j]:
                    j += 1
                elif ch.isupper():  # an uppercase letter we were not allowed to insert
                    return False
            return j == len(pattern)

        return [matches(q) for q in queries]
