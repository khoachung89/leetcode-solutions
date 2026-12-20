from typing import List


class Solution:
    def cycleLengthQueries(self, n: int, queries: List[List[int]]) -> List[int]:
        answer = []
        for a, b in queries:
            edges = 0
            while a != b:
                # the larger label is never shallower, so lift it to its parent
                if a > b:
                    a //= 2
                else:
                    b //= 2
                edges += 1
            answer.append(edges + 1)  # the added edge closes the cycle
        return answer
