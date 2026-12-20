class Solution:
    def dayOfYear(self, date: str) -> int:
        year, month, day = int(date[:4]), int(date[5:7]), int(date[8:])
        days_in_month = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
        # Gregorian leap year: divisible by 4, except centuries not divisible by 400.
        if (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:
            days_in_month[1] = 29
        return sum(days_in_month[:month - 1]) + day
