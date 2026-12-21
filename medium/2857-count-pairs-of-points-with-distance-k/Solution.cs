public class Solution
{
    public int CountPairs(IList<IList<int>> coordinates, int k)
    {
        var seen = new Dictionary<long, int>(); // (x << 21) | y -> how many earlier points sit there
        int total = 0;
        foreach (var p in coordinates)
        {
            int x = p[0], y = p[1];
            // The distance splits as a + (k - a) between the two XORs.
            for (int a = 0; a <= k; a++)
            {
                long key = ((long)(x ^ a) << 21) | (long)(y ^ (k - a));
                if (seen.TryGetValue(key, out int c)) total += c;
            }
            long own = ((long)x << 21) | (long)y;
            seen.TryGetValue(own, out int cur);
            seen[own] = cur + 1;
        }
        return total;
    }
}
