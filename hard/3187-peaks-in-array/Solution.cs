public class Solution
{
    private int[] tree = Array.Empty<int>();
    private int n;

    public IList<int> CountOfPeaks(int[] nums, int[][] queries)
    {
        n = nums.Length;
        tree = new int[n + 1]; // Fenwick tree over the 0/1 "is a peak" flags
        var peak = new int[n];
        for (int i = 0; i < n; i++)
        {
            peak[i] = IsPeak(nums, i);
            if (peak[i] == 1) Add(i, 1);
        }

        var ans = new List<int>();
        foreach (var q in queries)
        {
            int a = q[1], b = q[2];
            if (q[0] == 1)
            {
                // the ends of the subarray can never be peaks
                ans.Add(b - a >= 2 ? Prefix(b) - Prefix(a + 1) : 0);
            }
            else
            {
                nums[a] = b;
                for (int i = a - 1; i <= a + 1; i++)
                {
                    if (i < 0 || i >= n) continue;
                    int p = IsPeak(nums, i);
                    if (p != peak[i])
                    {
                        Add(i, p - peak[i]);
                        peak[i] = p;
                    }
                }
            }
        }
        return ans;
    }

    private int IsPeak(int[] nums, int i) =>
        i > 0 && i < n - 1 && nums[i] > nums[i - 1] && nums[i] > nums[i + 1] ? 1 : 0;

    private void Add(int i, int delta)
    {
        for (i++; i <= n; i += i & -i) tree[i] += delta;
    }

    private int Prefix(int i) // number of peaks at indexes < i
    {
        int s = 0;
        for (; i > 0; i -= i & -i) s += tree[i];
        return s;
    }
}
