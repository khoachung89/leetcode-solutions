from collections import deque


class Solution:
    def minInteger(self, num: str, k: int) -> str:
        n = len(num)
        where = [deque() for _ in range(10)]  # positions of each digit, left to right
        for i, ch in enumerate(num):
            where[ord(ch) - 48].append(i)
        tree = [0] * (n + 1)  # Fenwick tree over original positions: 1 = already moved out

        def moved_before(i):  # how many positions < i were already taken
            s = 0
            while i > 0:
                s += tree[i]
                i -= i & -i
            return s

        def mark(i):
            i += 1
            while i <= n:
                tree[i] += 1
                i += i & -i

        out = []
        for _ in range(n):
            for d in range(10):
                if where[d]:
                    pos = where[d][0]
                    cost = pos - moved_before(pos)  # digits still standing in front of it
                    if cost <= k:
                        k -= cost
                        where[d].popleft()
                        mark(pos)
                        out.append(chr(48 + d))
                        break
        return "".join(out)
