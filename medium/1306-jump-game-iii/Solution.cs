public class Solution
{
    public bool CanReach(int[] arr, int start)
    {
        // BFS over indexes; each index has at most two outgoing jumps.
        int n = arr.Length;
        var seen = new bool[n];
        seen[start] = true;
        var queue = new Queue<int>();
        queue.Enqueue(start);
        while (queue.Count > 0)
        {
            int i = queue.Dequeue();
            if (arr[i] == 0) return true;
            foreach (int j in new[] { i + arr[i], i - arr[i] })
            {
                if (j >= 0 && j < n && !seen[j])
                {
                    seen[j] = true;
                    queue.Enqueue(j);
                }
            }
        }
        return false;
    }
}
