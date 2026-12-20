from typing import List


class Solution:
    def latestTimeCatchTheBus(self, buses: List[int], passengers: List[int], capacity: int) -> int:
        buses.sort()
        passengers.sort()
        j = 0  # next passenger in line
        seats = 0
        for bus in buses:
            seats = capacity
            while seats and j < len(passengers) and passengers[j] <= bus:
                j += 1
                seats -= 1
        # Last bus has a free seat: arriving at its departure works; else beat the last boarder.
        ans = buses[-1] if seats else passengers[j - 1]
        # Step back past passengers who already hold that exact time.
        while j > 0 and passengers[j - 1] == ans:
            ans -= 1
            j -= 1
        return ans
