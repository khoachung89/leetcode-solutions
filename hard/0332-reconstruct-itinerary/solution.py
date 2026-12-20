from collections import defaultdict
from typing import List


class Solution:
    def findItinerary(self, tickets: List[List[str]]) -> List[str]:
        graph = defaultdict(list)
        # Sort descending so pop() from the end yields the smallest destination first.
        for src, dst in sorted(tickets, reverse=True):
            graph[src].append(dst)
        route: List[str] = []
        stack = ["JFK"]
        while stack:  # Hierholzer's algorithm, iterative
            top = stack[-1]
            if graph[top]:
                stack.append(graph[top].pop())
            else:
                route.append(stack.pop())  # dead end: airport is finished
        return route[::-1]
