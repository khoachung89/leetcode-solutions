public class Solution
{
    public IList<int> FindGoodIntegers(int n)
    {
        var count = new Dictionary<long, int>();
        for (long a = 1; 2 * a * a * a <= n; a++) // a <= b, so a^3 + b^3 >= 2a^3
        {
            for (long b = a; a * a * a + b * b * b <= n; b++)
            {
                long x = a * a * a + b * b * b;
                count[x] = count.GetValueOrDefault(x) + 1;
            }
        }
        var res = new List<int>();
        foreach (var kv in count) if (kv.Value >= 2) res.Add((int)kv.Key);
        res.Sort();
        return res;
    }
}
