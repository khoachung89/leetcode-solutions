public class Solution
{
    private int[] tree = Array.Empty<int>();
    private int size;

    private void Add(int i, int delta)
    {
        for (; i <= size; i += i & -i) tree[i] += delta;
    }

    private int Prefix(int i)
    {
        int s = 0;
        for (; i > 0; i -= i & -i) s += tree[i];
        return s;
    }

    public int[] ProcessQueries(int[] queries, int m)
    {
        int n = queries.Length;
        size = n + m;
        tree = new int[size + 1];
        var pos = new int[m + 1];
        for (int v = 1; v <= m; v++)
        {
            pos[v] = n + v;
            Add(pos[v], 1);
        }
        var result = new int[n];
        int front = n;
        for (int k = 0; k < n; k++)
        {
            int q = queries[k];
            result[k] = Prefix(pos[q]) - 1;
            Add(pos[q], -1);
            pos[q] = front;
            Add(front, 1);
            front--;
        }
        return result;
    }
}
