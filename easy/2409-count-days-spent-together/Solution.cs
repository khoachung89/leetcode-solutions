public class Solution
{
    private static readonly int[] Days = { 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31 };

    private static int DayOfYear(string date)
    {
        int month = int.Parse(date.Substring(0, 2));
        int total = int.Parse(date.Substring(3));
        for (int m = 0; m < month - 1; m++) total += Days[m];
        return total;
    }

    public int CountDaysTogether(string arriveAlice, string leaveAlice, string arriveBob, string leaveBob)
    {
        int start = Math.Max(DayOfYear(arriveAlice), DayOfYear(arriveBob));
        int stop = Math.Min(DayOfYear(leaveAlice), DayOfYear(leaveBob));
        return Math.Max(0, stop - start + 1);
    }
}
