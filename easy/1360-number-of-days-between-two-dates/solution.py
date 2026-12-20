class Solution:
    def daysBetweenDates(self, date1: str, date2: str) -> int:
        return abs(self._days_since_1971(date1) - self._days_since_1971(date2))

    @staticmethod
    def _is_leap(y: int) -> bool:
        return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)

    def _days_since_1971(self, date: str) -> int:
        # Count the days from 1971-01-01 to the given "YYYY-MM-DD".
        y, m, d = map(int, date.split("-"))
        month_days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
        days = d - 1
        for year in range(1971, y):
            days += 366 if self._is_leap(year) else 365
        for month in range(1, m):
            days += month_days[month - 1]
            if month == 2 and self._is_leap(y):
                days += 1
        return days
