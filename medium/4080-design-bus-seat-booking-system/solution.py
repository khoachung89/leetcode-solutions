class BusBooking:
    def __init__(self, n: int):
        # cost[row * 4 + seat] = cost paid when the seat was booked, 0 if free
        self.cost = [0] * ((n + 1) * 4)
        self.total = 0
        self.booked = 0

    def toggle(self, seat: str) -> None:
        col = ord(seat[0]) - ord("A")  # A=0, B=1, C=2, D=3
        row = int(seat[1:])
        idx = row * 4 + col
        if self.cost[idx]:
            self.total -= self.cost[idx]
            self.cost[idx] = 0
            self.booked -= 1
            return
        c = 1
        if col == 0 and self.cost[row * 4 + 1]:
            c = 3
        elif col == 3 and self.cost[row * 4 + 2]:
            c = 3
        self.cost[idx] = c
        self.total += c
        self.booked += 1

    def getTotalTime(self) -> int:
        return self.total

    def getMinTime(self) -> int:
        # book every window seat before its middle neighbour: each seat costs 1
        return self.booked
