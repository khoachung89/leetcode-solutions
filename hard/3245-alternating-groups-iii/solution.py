from typing import List


class Fenwick:
    def __init__(self, n: int):
        self.n = n
        self.tree = [0] * (n + 1)
        self.log = 1
        while (1 << self.log) <= n:
            self.log += 1

    def add(self, i: int, delta: int) -> None:  # 1-based
        while i <= self.n:
            self.tree[i] += delta
            i += i & -i

    def prefix(self, i: int) -> int:  # sum of positions 1..i
        total = 0
        while i > 0:
            total += self.tree[i]
            i -= i & -i
        return total

    def kth(self, k: int) -> int:  # smallest position whose prefix sum reaches k
        pos = 0
        for b in range(self.log, -1, -1):
            nxt = pos + (1 << b)
            if nxt <= self.n and self.tree[nxt] < k:
                pos = nxt
                k -= self.tree[nxt]
        return pos + 1


class Solution:
    def numberOfAlternatingGroups(self, colors: List[int], queries: List[List[int]]) -> List[int]:
        n = len(colors)
        breaks = Fenwick(n)     # position b+1 holds 1 when colors[b] == colors[b+1] (a "break")
        run_count = Fenwick(n)  # indexed by run length: how many runs have that length
        run_sum = Fenwick(n)    # indexed by run length: total length of those runs
        is_break = [False] * n

        def gap(a: int, b: int) -> int:  # run length from break a to the next break b
            d = (b - a) % n
            return d if d else n

        def change_run(length: int, sign: int) -> None:
            run_count.add(length, sign)
            run_sum.add(length, sign * length)

        def neighbours(p: int):  # previous and next break around p (p itself excluded)
            total = breaks.prefix(n)
            k = breaks.prefix(p)  # breaks at positions < p (p is 0-based, so 1..p)
            prev = breaks.kth(k) - 1 if k > 0 else breaks.kth(total) - 1
            k2 = breaks.prefix(p + 1)
            nxt = breaks.kth(k2 + 1) - 1 if k2 < total else breaks.kth(1) - 1
            return prev, nxt

        def add_break(p: int) -> None:
            if breaks.prefix(n) == 0:
                change_run(n, 1)
            else:
                q, r = neighbours(p)
                change_run(gap(q, r), -1)
                change_run(gap(q, p), 1)
                change_run(gap(p, r), 1)
            breaks.add(p + 1, 1)
            is_break[p] = True

        def remove_break(p: int) -> None:
            breaks.add(p + 1, -1)
            is_break[p] = False
            if breaks.prefix(n) == 0:
                change_run(n, -1)
            else:
                q, r = neighbours(p)
                change_run(gap(q, p), -1)
                change_run(gap(p, r), -1)
                change_run(gap(q, r), 1)

        for i in range(n):
            if colors[i] == colors[(i + 1) % n]:
                add_break(i)

        answer = []
        for q in queries:
            if q[0] == 1:
                size = q[1]
                if breaks.prefix(n) == 0:
                    answer.append(n)
                    continue
                cnt = run_count.prefix(n) - run_count.prefix(size - 1)
                total = run_sum.prefix(n) - run_sum.prefix(size - 1)
                answer.append(total - (size - 1) * cnt)
            else:
                idx, color = q[1], q[2]
                if colors[idx] == color:
                    continue
                spots = ((idx - 1) % n, idx)
                for p in spots:
                    if is_break[p]:
                        remove_break(p)
                colors[idx] = color
                for p in spots:
                    if colors[p] == colors[(p + 1) % n]:
                        add_break(p)
        return answer
