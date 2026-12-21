public class Solution
{
    public int CountPairs(int[] nums)
    {
        // one swap in each number equals two swaps in the larger one, so after sorting
        // we look up every value reachable from x with at most two swaps
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        var seen = new Dictionary<int, int>();
        var variants = new HashSet<int>();
        int total = 0;
        foreach (int x in sorted)
        {
            var d = x.ToString().Select(c => c - '0').ToArray();
            int L = d.Length;
            variants.Clear();
            variants.Add(x);
            for (int i = 0; i < L; i++)
                for (int j = i + 1; j < L; j++)
                {
                    if (d[i] == d[j]) continue;
                    (d[i], d[j]) = (d[j], d[i]);
                    variants.Add(ToNum(d));
                    for (int p = 0; p < L; p++)
                        for (int q = p + 1; q < L; q++)
                        {
                            if (d[p] == d[q]) continue;
                            (d[p], d[q]) = (d[q], d[p]);
                            variants.Add(ToNum(d));
                            (d[p], d[q]) = (d[q], d[p]);
                        }
                    (d[i], d[j]) = (d[j], d[i]);
                }
            foreach (int v in variants) total += seen.GetValueOrDefault(v);
            seen[x] = seen.GetValueOrDefault(x) + 1;
        }
        return total;
    }

    private static int ToNum(int[] d)
    {
        int v = 0;
        foreach (int c in d) v = v * 10 + c;
        return v;
    }
}
