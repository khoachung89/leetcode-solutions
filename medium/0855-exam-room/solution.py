from bisect import bisect_left, insort


class ExamRoom:
    def __init__(self, n: int):
        self.n = n
        self.taken = []  # occupied seats, sorted

    def seat(self) -> int:
        if not self.taken:
            seat = 0
        else:
            # candidate 1: the first seat (distance to the first student)
            seat, best = 0, self.taken[0]
            # candidate 2: the middle of each gap; strict > keeps the lowest seat on ties
            for a, b in zip(self.taken, self.taken[1:]):
                d = (b - a) // 2
                if d > best:
                    seat, best = a + d, d
            # candidate 3: the last seat
            if self.n - 1 - self.taken[-1] > best:
                seat = self.n - 1
        insort(self.taken, seat)
        return seat

    def leave(self, p: int) -> None:
        self.taken.pop(bisect_left(self.taken, p))
