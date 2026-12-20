from typing import List


class Solution:
    def maxDepthAfterSplit(self, seq: str) -> List[int]:
        answer = []
        depth = 0
        for ch in seq:
            if ch == "(":
                depth += 1
                answer.append(depth % 2)  # odd levels go to one string, even levels to the other
            else:
                answer.append(depth % 2)  # a ')' closes the level of its own '('
                depth -= 1
        return answer
