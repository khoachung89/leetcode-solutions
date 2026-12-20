public class Solution
{
    public int FindMinDifference(IList<string> timePoints)
    {
        const int day = 24 * 60;
        if (timePoints.Count > day) return 0; // pigeonhole: some minute repeats
        var seen = new bool[day];
        foreach (string t in timePoints)
        {
            int m = int.Parse(t.Substring(0, 2)) * 60 + int.Parse(t.Substring(3));
            if (seen[m]) return 0;
            seen[m] = true;
        }
        // Walk the minutes in order; compare neighbours, then wrap last -> first.
        int first = -1, prev = -1, best = day;
        for (int m = 0; m < day; m++)
        {
            if (!seen[m]) continue;
            if (prev >= 0) best = Math.Min(best, m - prev);
            else first = m;
            prev = m;
        }
        return Math.Min(best, first + day - prev);
    }
}
