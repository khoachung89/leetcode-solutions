public class Solution
{
    public int[] CountTasks(int[] tasks, int[] shifts)
    {
        // Track only `done`, the total work completed since the last restart.
        // Prefix sums tell how many tasks are fully finished for a given `done`.
        int n = tasks.Length;
        var prefix = new long[n];
        long run = 0;
        for (int i = 0; i < n; i++)
        {
            run += tasks[i];
            prefix[i] = run;
        }
        long total = run, done = 0;
        var ans = new int[shifts.Length];
        for (int j = 0; j < shifts.Length; j++)
        {
            if (done + shifts[j] >= total)
            {
                ans[j] = 0; // everything finished; leftover time is dropped
                done = 0;
            }
            else
            {
                done += shifts[j];
                // Number of prefix sums <= done (binary search).
                int lo = 0, hi = n;
                while (lo < hi)
                {
                    int mid = (lo + hi) >> 1;
                    if (prefix[mid] <= done) lo = mid + 1;
                    else hi = mid;
                }
                ans[j] = n - lo;
            }
        }
        return ans;
    }
}
