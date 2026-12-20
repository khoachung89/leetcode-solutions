import heapq


class SeatManager:
    def __init__(self, n: int):
        # Seats >= next_seat have never been handed out; freed holds returned seats,
        # all of them smaller than next_seat.
        self.next_seat = 1
        self.freed = []

    def reserve(self) -> int:
        if self.freed:
            return heapq.heappop(self.freed)
        seat = self.next_seat
        self.next_seat += 1
        return seat

    def unreserve(self, seatNumber: int) -> None:
        heapq.heappush(self.freed, seatNumber)
