from typing import List


class Solution:
    def corpFlightBookings(self, bookings: List[List[int]], n: int) -> List[int]:
        # diff[i] = seats on flight i+1 minus seats on flight i (0-based, one spare slot)
        diff = [0] * (n + 1)
        for first, last, seats in bookings:
            diff[first - 1] += seats
            diff[last] -= seats  # flight last+1 no longer gets these seats
        answer = [0] * n
        running = 0
        for i in range(n):
            running += diff[i]
            answer[i] = running
        return answer
