class Solution:
    def angleClock(self, hour: int, minutes: int) -> float:
        # Minute hand: 6 degrees per minute. Hour hand: 30 per hour plus 0.5 per minute.
        minute_angle = 6.0 * minutes
        hour_angle = 30.0 * (hour % 12) + 0.5 * minutes
        diff = abs(hour_angle - minute_angle)
        return min(diff, 360.0 - diff)  # the smaller of the two arcs
