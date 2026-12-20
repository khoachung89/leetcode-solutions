class Solution:
    def countTime(self, time: str) -> int:
        def matches(pattern: str, value: int) -> bool:
            text = f"{value:02d}"
            return all(p == "?" or p == c for p, c in zip(pattern, text))

        hours = sum(matches(time[:2], h) for h in range(24))
        minutes = sum(matches(time[3:], m) for m in range(60))
        return hours * minutes
