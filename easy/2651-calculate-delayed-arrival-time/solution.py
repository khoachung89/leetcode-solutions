class Solution:
    def findDelayedArrivalTime(self, arrivalTime: int, delayedTime: int) -> int:
        # Hours wrap around a 24-hour clock.
        return (arrivalTime + delayedTime) % 24
