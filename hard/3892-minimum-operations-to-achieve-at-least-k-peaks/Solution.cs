public class Solution
{
    public int MinOperations(int[] nums, int k)
    {
        int n = nums.Length;
        if (k == 0) return 0;
        if (k > n / 2) return -1; // peaks cannot touch on the circle
        // cost of making i a peak by raising nums[i] alone
        var val = new long[n];
        var left = new int[n];
        var right = new int[n];
        var alive = new bool[n];
        var heap = new PriorityQueue<(long V, int X), long>();
        for (int i = 0; i < n; i++)
        {
            int prev = (i - 1 + n) % n, next = (i + 1) % n;
            val[i] = Math.Max(0L, (long)Math.Max(nums[prev], nums[next]) + 1 - nums[i]);
            left[i] = prev;
            right[i] = next;
            alive[i] = true;
            heap.Enqueue((val[i], i), val[i]);
        }
        long total = 0;
        for (int step = 0; step < k; step++)
        {
            long v;
            int x;
            while (true)
            {
                (v, x) = heap.Dequeue();
                if (alive[x] && v == val[x]) break;
            }
            total += v;
            if (step == k - 1) break;
            // regret: picking the merged node later means "take l and r instead of x"
            int l = left[x], r = right[x];
            val[x] = val[l] + val[r] - val[x];
            alive[l] = alive[r] = false;
            left[x] = left[l];
            right[left[x]] = x;
            right[x] = right[r];
            left[right[x]] = x;
            heap.Enqueue((val[x], x), val[x]);
        }
        return (int)total;
    }
}
