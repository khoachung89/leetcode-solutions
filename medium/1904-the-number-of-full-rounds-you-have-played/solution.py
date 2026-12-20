class Solution:
    def numberOfRounds(self, loginTime: str, logoutTime: str) -> int:
        def minutes(t: str) -> int:
            return int(t[:2]) * 60 + int(t[3:])

        start = minutes(loginTime)
        finish = minutes(logoutTime)
        if finish < start:  # played past midnight
            finish += 24 * 60
        first = (start + 14) // 15  # first round boundary at or after login
        last = finish // 15  # last round boundary at or before logout
        return max(0, last - first)
