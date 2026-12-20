from bisect import bisect_right
from typing import List


class Solution:
    def closestRoom(self, rooms: List[List[int]], queries: List[List[int]]) -> List[int]:
        ids = sorted(r[0] for r in rooms)  # room ids are distinct
        m = len(ids)
        rank = {room_id: i + 1 for i, room_id in enumerate(ids)}
        tree = [0] * (m + 1)  # Fenwick tree: which ids are "open" (large enough)
        top = 1
        while top * 2 <= m:
            top *= 2

        def add(i: int) -> None:
            while i <= m:
                tree[i] += 1
                i += i & -i

        def prefix(i: int) -> int:
            s = 0
            while i > 0:
                s += tree[i]
                i -= i & -i
            return s

        def kth(k: int) -> int:  # id of the k-th smallest open room
            pos, step = 0, top
            while step:
                if pos + step <= m and tree[pos + step] < k:
                    pos += step
                    k -= tree[pos]
                step >>= 1
            return ids[pos]

        by_size = sorted(rooms, key=lambda r: -r[1])
        order = sorted(range(len(queries)), key=lambda q: -queries[q][1])
        ans = [-1] * len(queries)
        j = opened = 0
        for q in order:
            preferred, min_size = queries[q]
            while j < m and by_size[j][1] >= min_size:
                add(rank[by_size[j][0]])
                opened += 1
                j += 1
            if opened == 0:
                continue
            c = prefix(bisect_right(ids, preferred))  # open rooms with id <= preferred
            best = -1
            if c > 0:
                best = kth(c)  # closest from below
            if c < opened:
                above = kth(c + 1)  # closest from above
                if best == -1 or above - preferred < preferred - best:
                    best = above
            ans[q] = best
        return ans
