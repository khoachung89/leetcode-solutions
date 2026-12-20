from typing import List


class Solution:
    def findCenter(self, edges: List[List[int]]) -> int:
        a, b = edges[0]
        # The center lies on every edge, so it is the endpoint shared by the first two.
        return a if a in edges[1] else b
