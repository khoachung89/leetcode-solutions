class Solution:
    def dayOfTheWeek(self, day: int, month: int, year: int) -> str:
        names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
        month_days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

        def is_leap(y: int) -> bool:
            return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)

        # Count the days from 1971-01-01, which was a Friday.
        days = 0
        for y in range(1971, year):
            days += 366 if is_leap(y) else 365
        for m in range(1, month):
            days += month_days[m - 1] + (1 if m == 2 and is_leap(year) else 0)
        days += day - 1
        return names[(5 + days) % 7]
