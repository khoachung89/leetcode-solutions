public class Solution
{
    private static readonly string[] Names =
        { "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday" };
    private static readonly int[] MonthDays = { 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31 };

    public string DayOfTheWeek(int day, int month, int year)
    {
        // Count the days from 1971-01-01, which was a Friday.
        int days = 0;
        for (int y = 1971; y < year; y++) days += IsLeap(y) ? 366 : 365;
        for (int m = 1; m < month; m++) days += MonthDays[m - 1] + (m == 2 && IsLeap(year) ? 1 : 0);
        days += day - 1;
        return Names[(5 + days) % 7];
    }

    private static bool IsLeap(int y) => y % 4 == 0 && (y % 100 != 0 || y % 400 == 0);
}
