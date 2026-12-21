public class Solution
{
    public int SecondsBetweenTimes(string startTime, string endTime)
    {
        return Seconds(endTime) - Seconds(startTime);
    }

    private static int Seconds(string t)
    {
        var parts = t.Split(':');
        return int.Parse(parts[0]) * 3600 + int.Parse(parts[1]) * 60 + int.Parse(parts[2]);
    }
}
