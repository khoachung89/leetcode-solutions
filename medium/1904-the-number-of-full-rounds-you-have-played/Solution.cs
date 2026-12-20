public class Solution
{
    public int NumberOfRounds(string loginTime, string logoutTime)
    {
        int start = Minutes(loginTime);
        int finish = Minutes(logoutTime);
        if (finish < start) finish += 24 * 60; // played past midnight
        int first = (start + 14) / 15; // first boundary at or after login
        int last = finish / 15; // last boundary at or before logout
        return Math.Max(0, last - first);
    }

    private static int Minutes(string t) =>
        int.Parse(t.Substring(0, 2)) * 60 + int.Parse(t.Substring(3));
}
