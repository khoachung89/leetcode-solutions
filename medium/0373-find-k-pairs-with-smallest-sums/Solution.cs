public class Solution
{
    public IList<IList<int>> KSmallestPairs(int[] nums1, int[] nums2, int k)
    {
        // Row i is the sorted sequence nums1[i] + nums2[0], nums1[i] + nums2[1], ...
        // Merge the rows with a min-heap that holds each row's next candidate.
        // Sums can reach +-2 * 10^9, so the priority is a long.
        var heap = new PriorityQueue<(int i, int j), long>();
        for (int i = 0; i < Math.Min(k, nums1.Length); i++) heap.Enqueue((i, 0), (long)nums1[i] + nums2[0]);
        var result = new List<IList<int>>();
        while (heap.Count > 0 && result.Count < k)
        {
            var (i, j) = heap.Dequeue();
            result.Add(new List<int> { nums1[i], nums2[j] });
            if (j + 1 < nums2.Length) heap.Enqueue((i, j + 1), (long)nums1[i] + nums2[j + 1]);
        }
        return result;
    }
}
