from typing import List


class BookMyShow:
    def __init__(self, n: int, m: int):
        self.n, self.m = n, m
        self.free = [m] * n  # free seats per row
        self.mx = [0] * (4 * n)  # segment tree: max free seats in a range of rows
        self.sm = [0] * (4 * n)  # segment tree: total free seats in a range of rows
        self.first = 0  # every row before this one is full
        self._build(1, 0, n - 1)

    def _build(self, node, lo, hi):
        if lo == hi:
            self.mx[node] = self.sm[node] = self.m
            return
        mid = (lo + hi) // 2
        self._build(2 * node, lo, mid)
        self._build(2 * node + 1, mid + 1, hi)
        self.mx[node] = max(self.mx[2 * node], self.mx[2 * node + 1])
        self.sm[node] = self.sm[2 * node] + self.sm[2 * node + 1]

    def _set(self, node, lo, hi, row, value):
        if lo == hi:
            self.mx[node] = self.sm[node] = value
            return
        mid = (lo + hi) // 2
        if row <= mid:
            self._set(2 * node, lo, mid, row, value)
        else:
            self._set(2 * node + 1, mid + 1, hi, row, value)
        self.mx[node] = max(self.mx[2 * node], self.mx[2 * node + 1])
        self.sm[node] = self.sm[2 * node] + self.sm[2 * node + 1]

    def _first_fit(self, node, lo, hi, k, max_row):
        # leftmost row <= max_row with at least k free seats, or -1
        if lo > max_row or self.mx[node] < k:
            return -1
        if lo == hi:
            return lo
        mid = (lo + hi) // 2
        r = self._first_fit(2 * node, lo, mid, k, max_row)
        return r if r != -1 else self._first_fit(2 * node + 1, mid + 1, hi, k, max_row)

    def _sum(self, node, lo, hi, max_row):
        # total free seats in rows 0..max_row
        if lo > max_row:
            return 0
        if hi <= max_row:
            return self.sm[node]
        mid = (lo + hi) // 2
        return self._sum(2 * node, lo, mid, max_row) + self._sum(2 * node + 1, mid + 1, hi, max_row)

    def gather(self, k: int, maxRow: int) -> List[int]:
        row = self._first_fit(1, 0, self.n - 1, k, maxRow)
        if row == -1:
            return []
        seat = self.m - self.free[row]  # seats are filled from the left
        self.free[row] -= k
        self._set(1, 0, self.n - 1, row, self.free[row])
        return [row, seat]

    def scatter(self, k: int, maxRow: int) -> bool:
        if self._sum(1, 0, self.n - 1, maxRow) < k:
            return False
        while k > 0:  # fill the lowest rows first; each row becomes full at most once
            take = min(k, self.free[self.first])
            self.free[self.first] -= take
            self._set(1, 0, self.n - 1, self.first, self.free[self.first])
            k -= take
            if self.free[self.first] == 0:
                self.first += 1
        return True
