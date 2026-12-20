public class Solution
{
    public IList<IList<int>> FindPrimePairs(int n)
    {
        var ans = new List<IList<int>>();
        if (n < 4) return ans;
        var composite = new bool[n + 1];
        composite[0] = composite[1] = true;
        for (long i = 2; i * i <= n; i++)
        {
            if (!composite[i])
                for (long j = i * i; j <= n; j += i) composite[j] = true;
        }
        for (int x = 2; x <= n / 2; x++)
        {
            if (!composite[x] && !composite[n - x]) ans.Add(new List<int> { x, n - x });
        }
        return ans;
    }
}
