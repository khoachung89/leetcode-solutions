public class Solution
{
    public int MinJumps(int[] arr)
    {
        int n = arr.Length;
        if (n == 1) return 0;
        var same = new Dictionary<int, List<int>>(); // value -> every index holding it
        for (int i = 0; i < n; i++)
        {
            if (!same.TryGetValue(arr[i], out var list)) same[arr[i]] = list = new List<int>();
            list.Add(i);
        }
        var dist = new int[n];
        Array.Fill(dist, -1);
        dist[0] = 0;
        var queue = new Queue<int>();
        queue.Enqueue(0);
        while (queue.Count > 0)
        {
            int i = queue.Dequeue();
            if (!same.Remove(arr[i], out var next)) next = new List<int>(); // use each value group once
            next.Add(i - 1);
            next.Add(i + 1);
            foreach (int j in next)
            {
                if (j >= 0 && j < n && dist[j] == -1)
                {
                    dist[j] = dist[i] + 1;
                    if (j == n - 1) return dist[j];
                    queue.Enqueue(j);
                }
            }
        }
        return dist[n - 1];
    }
}
