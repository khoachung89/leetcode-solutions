public class Solution
{
    public long CountSubarrays(int[] nums, int k, int m)
    {
        var positions = new Dictionary<int, List<int>>(); // value -> its indexes seen so far
        // Largest left end l for which v occurs at least m times in [l, r].
        int Key(int v)
        {
            var p = positions[v];
            return p.Count >= m ? p[p.Count - m] : -1;
        }
        var cnt1 = new Dictionary<int, int>(); // window [lo1, r]: at most k distinct
        var cnt2 = new Dictionary<int, int>(); // window [lo2, r]: at most k - 1 distinct
        int distinct1 = 0, distinct2 = 0, lo1 = 0, lo2 = 0;
        long total = 0;
        var heapKeys = new PriorityQueue<(int Key, int Value), int>(); // lazily cleaned
        for (int r = 0; r < nums.Length; r++)
        {
            int x = nums[r];
            if (!positions.TryGetValue(x, out var list)) positions[x] = list = new List<int>();
            list.Add(r);
            int c1 = cnt1.GetValueOrDefault(x);
            if (c1 == 0) distinct1++;
            cnt1[x] = c1 + 1;
            int c2 = cnt2.GetValueOrDefault(x);
            if (c2 == 0) distinct2++;
            cnt2[x] = c2 + 1;
            while (distinct1 > k)
            {
                int y = nums[lo1++];
                if (--cnt1[y] == 0) distinct1--;
            }
            while (distinct2 > k - 1)
            {
                int y = nums[lo2++];
                if (--cnt2[y] == 0) distinct2--;
            }
            int kx = Key(x);
            heapKeys.Enqueue((kx, x), kx);
            if (distinct1 != k) continue;
            // Left ends lo1 .. lo2-1 give exactly k distinct values, always the same
            // set (the values of [lo1, r]); each value needs l <= Key(value).
            while (true)
            {
                var top = heapKeys.Peek();
                if (cnt1.GetValueOrDefault(top.Value) == 0 || top.Key != Key(top.Value)) heapKeys.Dequeue();
                else break;
            }
            int limit = Math.Min(lo2 - 1, heapKeys.Peek().Key);
            if (limit >= lo1) total += limit - lo1 + 1;
        }
        return total;
    }
}
