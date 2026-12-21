public class Solution
{
    // Divide and conquer: for each split, add the subarrays that cross the middle.
    public double ExtremumRatioSum(int[] nums)
    {
        int n = nums.Length;
        double total = n; // every single-element subarray has ratio 1
        var RM = new int[n];
        var Rm = new int[n];
        var PB = new double[n + 1];
        var PM = new double[n + 1];
        var PI = new double[n + 1];
        var stack = new Stack<(int lo, int hi)>();
        stack.Push((0, n - 1));
        while (stack.Count > 0)
        {
            var (lo, hi) = stack.Pop();
            if (lo >= hi) continue;
            int mid = (lo + hi) / 2;
            stack.Push((lo, mid));
            stack.Push((mid + 1, hi));
            int m = hi - mid;
            int mx = 0, mn = int.MaxValue;
            PB[0] = PM[0] = PI[0] = 0;
            for (int t = 0; t < m; t++)
            {
                int x = nums[mid + 1 + t];
                if (x > mx) mx = x;
                if (x < mn) mn = x;
                RM[t] = mx; Rm[t] = mn; // prefix max / min of the right half
                PB[t + 1] = PB[t] + (double)mx / mn;
                PM[t + 1] = PM[t] + mx;
                PI[t + 1] = PI[t] + 1.0 / mn;
            }
            int LM = 0, Lm = int.MaxValue, p1 = 0, p2 = 0;
            for (int l = mid; l >= lo; l--)
            {
                int x = nums[l];
                if (x > LM) LM = x;
                if (x < Lm) Lm = x;
                while (p1 < m && RM[p1] <= LM) p1++; // first right index whose max exceeds LM
                while (p2 < m && Rm[p2] >= Lm) p2++; // first right index whose min is below Lm
                int a = Math.Min(p1, p2), b = Math.Max(p1, p2);
                total += (double)a * LM / Lm; // max and min both from the left half
                total += PB[m] - PB[b]; // max and min both from the right half
                if (p1 < p2) total += (PM[b] - PM[a]) / Lm; // max right, min left
                else total += LM * (PI[b] - PI[a]); // max left, min right
            }
        }
        return total;
    }
}
