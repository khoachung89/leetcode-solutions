public class Solution
{
    public int MinSplitMerge(int[] nums1, int[] nums2)
    {
        string goal = string.Join(",", nums2);
        string startKey = string.Join(",", nums1);
        if (startKey == goal) return 0;
        int n = nums1.Length;
        var dist = new Dictionary<string, int> { [startKey] = 0 };
        var queue = new Queue<int[]>();
        queue.Enqueue(nums1);
        while (queue.Count > 0)
        {
            var cur = queue.Dequeue();
            int d = dist[string.Join(",", cur)];
            for (int left = 0; left < n; left++)
            {
                for (int right = left; right < n; right++)
                {
                    var block = cur[left..(right + 1)];
                    var rest = cur[..left].Concat(cur[(right + 1)..]).ToArray();
                    for (int pos = 0; pos <= rest.Length; pos++)
                    {
                        var nxt = rest[..pos].Concat(block).Concat(rest[pos..]).ToArray();
                        string key = string.Join(",", nxt);
                        if (dist.ContainsKey(key)) continue;
                        if (key == goal) return d + 1;
                        dist[key] = d + 1;
                        queue.Enqueue(nxt);
                    }
                }
            }
        }
        return -1;
    }
}
