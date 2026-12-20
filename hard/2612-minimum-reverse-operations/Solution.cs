public class Solution
{
    private int[] nxt = Array.Empty<int>();

    public int[] MinReverseOperations(int n, int p, int[] banned, int k)
    {
        // nxt[j] leads to the smallest unvisited index >= j of j's parity.
        nxt = new int[n + 2];
        for (int j = 0; j < n + 2; j++) nxt[j] = j;

        var ans = new int[n];
        Array.Fill(ans, -1);
        ans[p] = 0;
        nxt[p] = p + 2;
        foreach (int b in banned) nxt[b] = b + 2;

        var queue = new Queue<int>();
        queue.Enqueue(p);
        while (queue.Count > 0)
        {
            int i = queue.Dequeue();
            int lo = 2 * Math.Max(0, i - k + 1) + k - 1 - i;
            int hi = 2 * Math.Min(i, n - k) + k - 1 - i;
            for (int j = Find(lo); j <= hi; j = Find(j + 2))
            {
                ans[j] = ans[i] + 1;
                queue.Enqueue(j);
                nxt[j] = j + 2;
            }
        }
        return ans;
    }

    private int Find(int start)
    {
        int root = start;
        while (nxt[root] != root) root = nxt[root];
        int j = start;
        while (nxt[j] != root)
        {
            int next = nxt[j];
            nxt[j] = root;
            j = next;
        }
        return root;
    }
}
