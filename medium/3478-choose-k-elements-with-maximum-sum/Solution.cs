public class Solution
{
    public long[] FindMaxSum(int[] nums1, int[] nums2, int k)
    {
        int n = nums1.Length;
        var order = Enumerable.Range(0, n).OrderBy(i => nums1[i]).ToArray();
        var ans = new long[n];
        var heap = new PriorityQueue<int, int>(); // min-heap of the k largest nums2 values seen so far
        long total = 0;
        int a = 0;
        while (a < n)
        {
            int b = a;
            // group equal nums1 values: they share the same answer
            while (b < n && nums1[order[b]] == nums1[order[a]]) ans[order[b++]] = total;
            for (int t = a; t < b; t++)
            {
                int v = nums2[order[t]];
                heap.Enqueue(v, v);
                total += v;
                if (heap.Count > k) total -= heap.Dequeue();
            }
            a = b;
        }
        return ans;
    }
}
