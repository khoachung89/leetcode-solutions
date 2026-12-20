from typing import List


class Solution:
    def divideString(self, s: str, k: int, fill: str) -> List[str]:
        groups = []
        for i in range(0, len(s), k):
            part = s[i:i + k]
            groups.append(part + fill * (k - len(part)))
        return groups
