from collections import defaultdict, deque
from typing import List


class Solution:
    def numBusesToDestination(self, routes: List[List[int]], source: int, target: int) -> int:
        if source == target:
            return 0
        # stop -> list of routes (buses) that serve it
        buses_at = defaultdict(list)
        for bus, route in enumerate(routes):
            for stop in route:
                buses_at[stop].append(bus)

        # BFS over buses: level k = buses reachable with k rides
        used_bus = [False] * len(routes)
        seen_stop = {source}
        queue = deque([source])
        rides = 0
        while queue:
            rides += 1
            for _ in range(len(queue)):
                stop = queue.popleft()
                for bus in buses_at[stop]:
                    if used_bus[bus]:
                        continue
                    used_bus[bus] = True  # each route is expanded only once
                    for nxt in routes[bus]:
                        if nxt == target:
                            return rides
                        if nxt not in seen_stop:
                            seen_stop.add(nxt)
                            queue.append(nxt)
        return -1
