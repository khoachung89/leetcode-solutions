import heapq
from typing import List


class Solution:
    def busiestServers(self, k: int, arrival: List[int], load: List[int]) -> List[int]:
        # Free servers are stored as "virtual" ids v >= i with v % k == server id, so the smallest
        # virtual id is the first free server at or after i % k, going round the circle.
        free = list(range(k))
        busy = []  # (time it becomes free, server id)
        handled = [0] * k
        for i, (start, length) in enumerate(zip(arrival, load)):
            while busy and busy[0][0] <= start:
                _, server = heapq.heappop(busy)
                heapq.heappush(free, i + (server - i) % k)
            if not free:
                continue  # every server is busy: the request is dropped
            server = heapq.heappop(free) % k
            handled[server] += 1
            heapq.heappush(busy, (start + length, server))
        most = max(handled)
        return [s for s in range(k) if handled[s] == most]
