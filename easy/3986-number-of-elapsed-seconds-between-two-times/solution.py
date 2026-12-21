class Solution:
    def secondsBetweenTimes(self, startTime: str, endTime: str) -> int:
        def seconds(t: str) -> int:
            h, m, s = (int(part) for part in t.split(":"))
            return h * 3600 + m * 60 + s

        return seconds(endTime) - seconds(startTime)
