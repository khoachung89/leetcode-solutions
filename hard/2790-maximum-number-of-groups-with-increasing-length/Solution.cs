public class Solution
{
    public int MaxIncreasingGroups(IList<int> usageLimits)
    {
        var sorted = usageLimits.ToArray();
        Array.Sort(sorted);
        long total = 0; // usage available from the smallest limits seen so far
        long k = 0;     // groups built so far (sizes 1..k)
        foreach (int u in sorted)
        {
            total += u;
            // Group k+1 needs the running total to reach 1 + 2 + ... + (k+1).
            if (total >= (k + 1) * (k + 2) / 2) k++;
        }
        return (int)k;
    }
}
