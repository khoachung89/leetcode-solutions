from typing import List


class Solution:
    def carFleet(self, target: int, position: List[int], speed: List[int]) -> int:
        cars = sorted(zip(position, speed), reverse=True)  # closest to the target first
        fleets = 0
        lead_dist, lead_speed = 0, 1  # the fleet ahead; time = dist / speed (0 before any fleet)
        for pos, spd in cars:
            dist = target - pos
            # arrives strictly later than the fleet ahead (compare dist/spd > lead_dist/lead_speed exactly)
            if dist * lead_speed > lead_dist * spd:
                fleets += 1
                lead_dist, lead_speed = dist, spd
            # otherwise it catches up and joins that fleet
        return fleets
