from collections import deque


class RecentCounter:
    def __init__(self):
        self.calls = deque()  # times of pings inside the current window, oldest first

    def ping(self, t: int) -> int:
        self.calls.append(t)
        while self.calls[0] < t - 3000:  # times arrive increasing, so stale ones sit at the front
            self.calls.popleft()
        return len(self.calls)
