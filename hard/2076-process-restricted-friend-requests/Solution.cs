public class Solution
{
    private int[] parent = Array.Empty<int>();

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]]; // path halving
            x = parent[x];
        }
        return x;
    }

    public bool[] FriendRequests(int n, int[][] restrictions, int[][] requests)
    {
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;

        var result = new bool[requests.Length];
        for (int k = 0; k < requests.Length; k++)
        {
            int ru = Find(requests[k][0]), rv = Find(requests[k][1]);
            if (ru == rv) { result[k] = true; continue; } // already in the same group
            bool ok = true;
            // Merging ru and rv is forbidden if some restricted pair would end up together.
            foreach (var r in restrictions)
            {
                int rx = Find(r[0]), ry = Find(r[1]);
                if ((rx == ru && ry == rv) || (rx == rv && ry == ru)) { ok = false; break; }
            }
            if (ok) parent[ru] = rv;
            result[k] = ok;
        }
        return result;
    }
}
