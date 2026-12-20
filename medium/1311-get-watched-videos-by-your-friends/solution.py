from collections import Counter
from typing import List


class Solution:
    def watchedVideosByFriends(
        self, watchedVideos: List[List[str]], friends: List[List[int]], id: int, level: int
    ) -> List[str]:
        # BFS from `id`, one whole level per round, to find people at exactly `level`.
        seen = {id}
        frontier = [id]
        for _ in range(level):
            nxt = []
            for p in frontier:
                for f in friends[p]:
                    if f not in seen:
                        seen.add(f)
                        nxt.append(f)
            frontier = nxt
        freq = Counter(v for p in frontier for v in watchedVideos[p])
        # Increasing frequency, ties broken alphabetically.
        return sorted(freq, key=lambda v: (freq[v], v))
