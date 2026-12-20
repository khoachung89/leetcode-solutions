public class Solution
{
    public int CountPairs(int[] deliciousness)
    {
        const long MOD = 1_000_000_007;
        var seen = new Dictionary<int, int>();
        long pairs = 0;
        foreach (int x in deliciousness)
        {
            // Pair x with every earlier item that completes it to a power of two (at most 2^21).
            for (int p = 0; p <= 21; p++)
            {
                if (seen.TryGetValue((1 << p) - x, out int c)) pairs += c;
            }
            seen[x] = seen.GetValueOrDefault(x) + 1;
        }
        return (int)(pairs % MOD);
    }
}
