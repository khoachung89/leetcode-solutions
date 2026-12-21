public class Solution
{
    public int[] MinDeletions(string s, int[][] queries)
    {
        var chars = s.ToCharArray();
        int n = chars.Length;
        var tree = new int[n + 1]; // Fenwick tree over bad[i] = (chars[i] == chars[i+1])
        void Update(int i, int delta) { for (i++; i <= n; i += i & -i) tree[i] += delta; }
        int Prefix(int i) { int t = 0; for (; i > 0; i -= i & -i) t += tree[i]; return t; }
        int Bad(int i) => i >= 0 && i < n - 1 && chars[i] == chars[i + 1] ? 1 : 0;

        for (int i = 0; i < n - 1; i++) if (Bad(i) == 1) Update(i, 1);
        var output = new List<int>();
        foreach (var q in queries)
        {
            if (q[0] == 1)
            {
                int j = q[1];
                int b0 = Bad(j - 1), b1 = Bad(j);
                chars[j] = chars[j] == 'A' ? 'B' : 'A';
                int a0 = Bad(j - 1), a1 = Bad(j);
                if (a0 != b0) Update(j - 1, a0 - b0);
                if (a1 != b1) Update(j, a1 - b1);
            }
            else
            {
                output.Add(Prefix(q[2]) - Prefix(q[1])); // equal pairs (i, i+1) with l <= i < r
            }
        }
        return output.ToArray();
    }
}
