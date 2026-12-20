public class Solution
{
    public long MaxScore(int[] nums1, int[] nums2, int k)
    {
        int n = nums1.Length;
        // visit indices by nums2 descending: the current nums2 is the minimum so far
        var order = Enumerable.Range(0, n).OrderByDescending(i => nums2[i]).ToArray();
        var heap = new PriorityQueue<int, int>(); // the k largest nums1 values chosen so far
        long total = 0, best = 0;
        foreach (int i in order)
        {
            heap.Enqueue(nums1[i], nums1[i]);
            total += nums1[i];
            if (heap.Count > k) total -= heap.Dequeue();
            if (heap.Count == k) best = Math.Max(best, total * nums2[i]);
        }
        return best;
    }
}
