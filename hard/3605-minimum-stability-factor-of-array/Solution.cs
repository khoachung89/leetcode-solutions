public class Solution
{
    private static int Gcd(int a, int b)
    {
        while (b != 0) { int t = a % b; a = b; b = t; }
        return a;
    }

    public int MinStable(int[] nums, int maxC)
    {
        int n = nums.Length;
        // sparse table: table[k][i] = gcd of nums[i .. i + 2^k - 1]
        var table = new List<int[]> { (int[])nums.Clone() };
        for (int k = 1; (1 << k) <= n; k++)
        {
            var prev = table[k - 1];
            int half = 1 << (k - 1);
            var row = new int[n - (1 << k) + 1];
            for (int i = 0; i < row.Length; i++) row[i] = Gcd(prev[i], prev[i + half]);
            table.Add(row);
        }

        // Greedy stabbing: every window of `length` with gcd >= 2 must hold a
        // changed element; change the window's last element to 1.
        int ChangesNeeded(int length)
        {
            int lv = 31 - System.Numerics.BitOperations.LeadingZeroCount((uint)length);
            var row = table[lv];
            int span = 1 << lv;
            int last = -1, cnt = 0;
            for (int r = length - 1; r < n; r++)
            {
                int l = r - length + 1;
                if (l > last && Gcd(row[l], row[r - span + 1]) >= 2)
                {
                    cnt++;
                    last = r;
                    if (cnt > maxC) break;
                }
            }
            return cnt;
        }

        // smallest answer L such that all windows of length L + 1 can be broken
        int lo = 0, hi = n;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (ChangesNeeded(mid + 1) <= maxC) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
