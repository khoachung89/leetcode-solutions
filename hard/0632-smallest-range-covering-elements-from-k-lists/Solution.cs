public class Solution
{
    public int[] SmallestRange(IList<IList<int>> nums)
    {
        // One pointer per list; the heap holds (list index, position) keyed by the pointed value.
        var heap = new PriorityQueue<(int list, int pos), int>();
        int curMax = int.MinValue;
        for (int i = 0; i < nums.Count; i++)
        {
            heap.Enqueue((i, 0), nums[i][0]);
            curMax = Math.Max(curMax, nums[i][0]);
        }
        heap.TryPeek(out _, out int first);
        int bestLo = first, bestHi = curMax;
        while (true)
        {
            heap.TryDequeue(out var e, out int lo);
            // The window [lo, curMax] holds one value from every list.
            if ((long)curMax - lo < (long)bestHi - bestLo) { bestLo = lo; bestHi = curMax; }
            if (e.pos + 1 == nums[e.list].Count) return new[] { bestLo, bestHi }; // list used up
            int nxt = nums[e.list][e.pos + 1];
            curMax = Math.Max(curMax, nxt);
            heap.Enqueue((e.list, e.pos + 1), nxt);
        }
    }
}
