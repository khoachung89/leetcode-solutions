from typing import List


class Solution:
    def fallingSquares(self, positions: List[List[int]]) -> List[int]:
        # Compress the first and last covered cell of every square; overlap of inclusive cell
        # ranges is preserved, so the segment tree only needs these points.
        coords = sorted({x for left, side in positions for x in (left, left + side - 1)})
        index = {x: i for i, x in enumerate(coords)}
        m = len(coords)
        top = [0] * (4 * m)  # max height in the node's range
        lazy = [0] * (4 * m)  # pending "set the whole range to this height" (0 = none)

        def push(node: int) -> None:
            if lazy[node]:
                for child in (2 * node, 2 * node + 1):
                    top[child] = lazy[child] = lazy[node]
                lazy[node] = 0

        def query(node: int, lo: int, hi: int, l: int, r: int) -> int:
            if r < lo or hi < l:
                return 0
            if l <= lo and hi <= r:
                return top[node]
            push(node)
            mid = (lo + hi) // 2
            return max(query(2 * node, lo, mid, l, r), query(2 * node + 1, mid + 1, hi, l, r))

        def assign(node: int, lo: int, hi: int, l: int, r: int, h: int) -> None:
            if r < lo or hi < l:
                return
            if l <= lo and hi <= r:
                top[node] = lazy[node] = h
                return
            push(node)
            mid = (lo + hi) // 2
            assign(2 * node, lo, mid, l, r, h)
            assign(2 * node + 1, mid + 1, hi, l, r, h)
            top[node] = max(top[2 * node], top[2 * node + 1])

        result, best = [], 0
        for left, side in positions:
            l, r = index[left], index[left + side - 1]
            h = query(1, 0, m - 1, l, r) + side  # lands on the highest point under it
            assign(1, 0, m - 1, l, r, h)
            best = max(best, h)
            result.append(best)
        return result
