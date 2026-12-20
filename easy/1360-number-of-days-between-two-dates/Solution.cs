public class Solution
{
    private static readonly int[] MonthDays = { 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31 };

    public int DaysBetweenDates(string date1, string date2)
    {
        return Math.Abs(DaysSince1971(date1) - DaysSince1971(date2));
    }

    private static bool IsLeap(int y) => y % 4 == 0 && (y % 100 != 0 || y % 400 == 0);

    // Days from 1971-01-01 to the given "YYYY-MM-DD".
    private static int DaysSince1971(string date)
    {
        var parts = date.Split('-');
        int y = int.Parse(parts[0]), m = int.Parse(parts[1]), d = int.Parse(parts[2]);
        int days = d - 1;
        for (int year = 1971; year < y; year++) days += IsLeap(year) ? 366 : 365;
        for (int month = 1; month < m; month++)
        {
            days += MonthDays[month - 1];
            if (month == 2 && IsLeap(y)) days++;
        }
        return days;
    }
}
