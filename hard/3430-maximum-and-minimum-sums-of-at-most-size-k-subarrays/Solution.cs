public class Solution
{
    public long MinMaxSubarraySum(int[] nums, int k)
    {
        int n = nums.Length;

        // Count (x, y) with 0 <= x < a, 0 <= y < b and x + y <= k - 1:
        // left extension x, right extension y, subarray length x + y + 1 <= k.
        long Pairs(long a, long b)
        {
            long K = k - 1;
            long xmax = Math.Min(a - 1, K);
            if (xmax < 0) return 0;
            long res = 0, start = 0;
            long full = Math.Min(xmax, K - b + 1); // for x <= full every y in [0, b) fits
            if (full >= 0)
            {
                res = (full + 1) * b;
                start = full + 1;
            }
            if (start <= xmax) // here y ranges over [0, K - x]
            {
                long cnt = xmax - start + 1;
                res += ((K - start + 1) + (K - xmax + 1)) * cnt / 2;
            }
            return res;
        }

        // better(p, q): p beats q as the chosen extreme; ties go to the left element.
        long Contribution(Func<int, int, bool> better)
        {
            var left = new int[n];
            var right = new int[n];
            var stack = new Stack<int>();
            for (int i = 0; i < n; i++)
            {
                while (stack.Count > 0 && !better(nums[stack.Peek()], nums[i])) stack.Pop();
                left[i] = i - (stack.Count > 0 ? stack.Peek() : -1);
                stack.Push(i);
            }
            stack.Clear();
            for (int i = n - 1; i >= 0; i--)
            {
                while (stack.Count > 0 && better(nums[i], nums[stack.Peek()])) stack.Pop();
                right[i] = (stack.Count > 0 ? stack.Peek() : n) - i;
                stack.Push(i);
            }
            long sum = 0;
            for (int i = 0; i < n; i++) sum += nums[i] * Pairs(left[i], right[i]);
            return sum;
        }

        return Contribution((p, q) => p >= q) + Contribution((p, q) => p <= q);
    }
}
