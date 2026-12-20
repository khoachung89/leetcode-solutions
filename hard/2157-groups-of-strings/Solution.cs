public class Solution
{
    private int[] parent = Array.Empty<int>();

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    private void Union(int a, int b)
    {
        int ra = Find(a), rb = Find(b);
        if (ra != rb) parent[ra] = rb;
    }

    public int[] GroupsOfStrings(string[] words)
    {
        // Each word is a set of letters -> a 26-bit mask. Equal masks share a node.
        var count = new Dictionary<int, int>();
        foreach (var w in words)
        {
            int mask = 0;
            foreach (char c in w) mask |= 1 << (c - 'a');
            count[mask] = count.GetValueOrDefault(mask) + 1;
        }
        var masks = count.Keys.ToArray();
        var index = new Dictionary<int, int>();
        for (int i = 0; i < masks.Length; i++) index[masks[i]] = i;
        parent = new int[masks.Length];
        for (int i = 0; i < masks.Length; i++) parent[i] = i;

        var removed = new Dictionary<int, int>(); // mask with one letter removed -> first node seen with it
        for (int i = 0; i < masks.Length; i++)
        {
            int m = masks[i];
            int bits = m;
            while (bits != 0)
            {
                int low = bits & -bits;
                bits ^= low;
                int smaller = m ^ low;
                // Add / delete a letter: the smaller mask is itself a word.
                if (index.TryGetValue(smaller, out int j)) Union(i, j);
                // Replace a letter: both words lose one letter and meet here.
                if (removed.TryGetValue(smaller, out int k)) Union(i, k);
                else removed[smaller] = i;
            }
        }

        var size = new Dictionary<int, int>();
        for (int i = 0; i < masks.Length; i++)
        {
            int r = Find(i);
            size[r] = size.GetValueOrDefault(r) + count[masks[i]];
        }
        return new[] { size.Count, size.Values.Max() };
    }
}
