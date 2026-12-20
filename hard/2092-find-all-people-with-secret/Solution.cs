public class Solution
{
    private int[] parent;

    public IList<int> FindAllPeople(int n, int[][] meetings, int firstPerson)
    {
        parent = new int[n];
        for (int p = 0; p < n; p++) parent[p] = p;

        Union(0, firstPerson);
        var sorted = meetings.OrderBy(m => m[2]).ToArray();
        int i = 0;
        while (i < sorted.Length)
        {
            int j = i;
            while (j < sorted.Length && sorted[j][2] == sorted[i][2]) j++;
            for (int k = i; k < j; k++) Union(sorted[k][0], sorted[k][1]);
            // People who met at this time but did not reach the secret forget these links.
            int root0 = Find(0);
            for (int k = i; k < j; k++)
            {
                int x = sorted[k][0], y = sorted[k][1];
                if (Find(x) != root0) parent[x] = x;
                if (Find(y) != root0) parent[y] = y;
            }
            i = j;
        }
        int r0 = Find(0);
        var result = new List<int>();
        for (int p = 0; p < n; p++) if (Find(p) == r0) result.Add(p);
        return result;
    }

    private int Find(int x)
    {
        int root = x;
        while (parent[root] != root) root = parent[root];
        while (parent[x] != root)
        {
            int next = parent[x];
            parent[x] = root; // path compression
            x = next;
        }
        return root;
    }

    private void Union(int a, int b)
    {
        int ra = Find(a), rb = Find(b);
        if (ra == rb) return;
        // Keep person 0's root as the root, so "knows the secret" is Find(x) == Find(0).
        if (rb == Find(0)) (ra, rb) = (rb, ra);
        parent[rb] = ra;
    }
}
