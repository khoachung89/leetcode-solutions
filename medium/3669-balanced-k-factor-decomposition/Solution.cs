public class Solution
{
    int[] best = new int[0];
    int bestDiff;
    readonly List<int> cur = new List<int>();

    static long Power(long b, int e)
    {
        long r = 1;
        for (int i = 0; i < e; i++) r *= b;
        return r;
    }

    // factors are chosen in non-decreasing order, each at least `low`
    void Go(int rem, int parts, int low)
    {
        if (parts == 1)
        {
            if (rem >= low)
            {
                int smallest = cur.Count > 0 ? cur[0] : rem;
                if (rem - smallest < bestDiff)
                {
                    bestDiff = rem - smallest;
                    best = cur.Append(rem).ToArray();
                }
            }
            return;
        }
        for (int f = low; Power(f, parts) <= rem; f++)
        {
            if (rem % f == 0)
            {
                cur.Add(f);
                Go(rem / f, parts - 1, f);
                cur.RemoveAt(cur.Count - 1);
            }
        }
    }

    public int[] MinDifference(int n, int k)
    {
        best = new int[0];
        bestDiff = n + 1;
        cur.Clear();
        Go(n, k, 1);
        return best;
    }
}
