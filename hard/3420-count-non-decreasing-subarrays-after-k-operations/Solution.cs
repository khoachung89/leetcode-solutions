public class Solution
{
    public long CountNonDecreasingSubarrays(int[] nums, int k)
    {
        int n = nums.Length;
        // Deque of blocks (value, length) covering nums[l..r] from left to right;
        // every position in a block has that block's value as its prefix maximum.
        var bval = new long[2 * n + 1];
        var blen = new int[2 * n + 1];
        int head = n, tail = n; // blocks live in [head, tail)
        long cost = 0; // increments needed to make nums[l..r] non-decreasing
        int r = n - 1;
        long total = 0;
        for (int l = n - 1; l >= 0; l--)
        {
            long x = nums[l];
            int size = 1;
            // nums[l] becomes the prefix maximum of every block it dominates.
            while (head < tail && bval[head] <= x)
            {
                cost += (x - bval[head]) * blen[head];
                size += blen[head];
                head++;
            }
            head--;
            bval[head] = x;
            blen[head] = size;
            // Shrink from the right while the window costs too much.
            while (cost > k)
            {
                cost -= bval[tail - 1] - nums[r];
                if (--blen[tail - 1] == 0) tail--;
                r--;
            }
            total += r - l + 1;
        }
        return total;
    }
}
