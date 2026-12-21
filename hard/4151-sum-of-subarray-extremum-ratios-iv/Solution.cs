public class Solution
{
    // floor(mx / v) counts the k >= 1 with mx >= k * v. For each element as the minimum,
    // count its subarrays for every threshold k * v; thresholds are answered offline with
    // a DSU that deletes positions whose value fell below the threshold.
    public long ExtremumRatioSum(int[] nums)
    {
        int n = nums.Length;
        // L[i], R[i]: nearest smaller element on each side (values are distinct)
        var L = new int[n];
        var R = new int[n];
        Array.Fill(R, n);
        var st = new Stack<int>();
        for (int i = 0; i < n; i++)
        {
            while (st.Count > 0 && nums[st.Peek()] > nums[i]) R[st.Pop()] = i;
            L[i] = st.Count > 0 ? st.Peek() : -1;
            st.Push(i);
        }
        // sparse table for range maximum
        var sp = new List<int[]> { (int[])nums.Clone() };
        for (int j = 1; (1 << j) <= n; j++)
        {
            int[] prev = sp[j - 1];
            int h = 1 << (j - 1);
            var row = new int[n - (1 << j) + 1];
            for (int k = 0; k < row.Length; k++) row[k] = Math.Max(prev[k], prev[k + h]);
            sp.Add(row);
        }
        int RangeMax(int a, int b)
        {
            int k = 31 - System.Numerics.BitOperations.LeadingZeroCount((uint)(b - a + 1));
            return Math.Max(sp[k][a], sp[k][b - (1 << k) + 1]);
        }
        int maxv = nums.Max();
        var pos = new int[maxv + 1];
        Array.Fill(pos, -1);
        for (int i = 0; i < n; i++) pos[nums[i]] = i;
        var buckets = new List<int>[maxv + 1];
        long total = 0;
        for (int i = 0; i < n; i++)
        {
            int v = nums[i];
            total += (long)(i - L[i]) * (R[i] - i); // k = 1: every subarray counts once
            int top = RangeMax(L[i] + 1, R[i] - 1);
            for (int t = 2 * v; t <= top; t += v) (buckets[t] ??= new List<int>()).Add(i);
        }
        var left = new int[n + 1]; // over x + 1, 0 = none
        var right = new int[n + 1]; // over x, n = none
        for (int x = 0; x <= n; x++) left[x] = right[x] = x;
        int Find(int[] par, int x)
        {
            int root = x;
            while (par[root] != root) root = par[root];
            while (par[x] != root) { int nx = par[x]; par[x] = root; x = nx; }
            return root;
        }
        for (int t = 2; t <= maxv; t++)
        {
            int p = pos[t - 1];
            if (p >= 0) { left[p + 1] = p; right[p] = p + 1; } // value t - 1 drops below the threshold
            if (buckets[t] == null) continue;
            foreach (int i in buckets[t])
            {
                int a = Math.Max(L[i], Find(left, i + 1) - 1); // nearest index left of i with value >= t
                int b = Math.Min(R[i], Find(right, i)); // nearest index right of i with value >= t
                total += (long)(i - L[i]) * (R[i] - i) - (long)(i - a) * (b - i);
            }
        }
        return total;
    }
}
