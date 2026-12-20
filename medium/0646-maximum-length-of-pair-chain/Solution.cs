public class Solution
{
    public int FindLongestChain(int[][] pairs)
    {
        var sorted = pairs.OrderBy(p => p[1]).ToArray(); // earliest finish first
        int count = 0;
        long lastEnd = long.MinValue; // right end of the last pair in the chain
        foreach (var p in sorted)
        {
            if (p[0] > lastEnd)
            {
                count++;
                lastEnd = p[1];
            }
        }
        return count;
    }
}
