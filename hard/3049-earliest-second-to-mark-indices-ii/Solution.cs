public class Solution
{
    public int EarliestSecondToMarkIndices(int[] nums, int[] changeIndices)
    {
        int n = nums.Length, m = changeIndices.Length;
        long total = n; // cost if every index is decremented to 0 then marked
        foreach (int x in nums) total += x;
        var first = new int[n];
        Array.Fill(first, -1);
        for (int s = m - 1; s >= 0; s--) first[changeIndices[s] - 1] = s;

        bool Can(int t)
        {
            long free = 0;     // seconds after the current one not yet given a job
            long need = total; // seconds still needed by indices that are not reset
            var heap = new PriorityQueue<int, int>(); // values of the indices we reset
            for (int s = t - 1; s >= 0; s--)
            {
                int i = changeIndices[s] - 1;
                int v = nums[i];
                if (v <= 1 || first[i] != s)
                {
                    free++; // resetting here would not save anything
                    continue;
                }
                if (free == 0)
                {
                    // no later second left to mark i; swap out a cheaper reset if any
                    if (heap.Count == 0 || heap.Peek() >= v)
                    {
                        free++;
                        continue;
                    }
                    need += heap.Dequeue() + 1L; // that index goes back to the slow way
                    free += 2;                   // its reset and mark seconds return
                }
                heap.Enqueue(v, v);
                need -= v + 1L; // i is reset at s and marked later
                free--;         // the later mark of i
            }
            return free >= need;
        }

        int lo = n, hi = m + 1;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (Can(mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo <= m ? lo : -1;
    }
}
