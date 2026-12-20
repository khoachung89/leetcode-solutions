public class Solution
{
    public int DayOfYear(string date)
    {
        int year = int.Parse(date.Substring(0, 4));
        int month = int.Parse(date.Substring(5, 2));
        int day = int.Parse(date.Substring(8));
        int[] daysInMonth = { 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31 };
        // Gregorian leap year: divisible by 4, except centuries not divisible by 400.
        if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) daysInMonth[1] = 29;
        int total = day;
        for (int m = 0; m < month - 1; m++) total += daysInMonth[m];
        return total;
    }
}
