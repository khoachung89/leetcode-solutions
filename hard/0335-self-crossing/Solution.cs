public class Solution
{
    public bool IsSelfCrossing(int[] distance)
    {
        long[] d = distance.Select(x => (long)x).ToArray(); // sums of two lengths may pass int.MaxValue
        for (int i = 3; i < d.Length; i++)
        {
            // Case 1: segment i crosses segment i-3 (a closing square corner).
            if (d[i] >= d[i - 2] && d[i - 1] <= d[i - 3]) return true;
            // Case 2: segment i meets segment i-4 head-on (lines i-1 and i-3 overlap).
            if (i >= 4 && d[i - 1] == d[i - 3] && d[i] + d[i - 4] >= d[i - 2]) return true;
            // Case 3: segment i crosses segment i-5 (spiral turning back inward).
            if (i >= 5 && d[i - 2] >= d[i - 4] && d[i] + d[i - 4] >= d[i - 2]
                && d[i - 1] <= d[i - 3] && d[i - 1] + d[i - 5] >= d[i - 3])
                return true;
        }
        return false;
    }
}
