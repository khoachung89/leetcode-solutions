public class Solution
{
    public int[] FindSubtreeSizes(int[] parent, string s)
    {
        int n = parent.Length;
        var children = new List<int>[n];
        for (int i = 0; i < n; i++) children[i] = new List<int>();
        for (int i = 1; i < n; i++) children[parent[i]].Add(i);
        var newParent = (int[])parent.Clone();
        var last = new Stack<int>[26]; // ancestors on the current path, per letter
        for (int c = 0; c < 26; c++) last[c] = new Stack<int>();
        var preorder = new List<int>(n);
        var stack = new Stack<(int node, int idx)>();
        stack.Push((0, 0));
        while (stack.Count > 0)
        {
            var (node, idx) = stack.Pop();
            int c = s[node] - 'a';
            if (idx == 0)
            {
                preorder.Add(node);
                if (last[c].Count > 0) newParent[node] = last[c].Peek(); // closest same-letter ancestor
                last[c].Push(node);
            }
            if (idx < children[node].Count)
            {
                stack.Push((node, idx + 1));
                stack.Push((children[node][idx], 0));
            }
            else
            {
                last[c].Pop();
            }
        }
        // A new parent is an old ancestor, so reversed pre-order handles children first.
        var size = new int[n];
        Array.Fill(size, 1);
        for (int i = n - 1; i >= 0; i--)
        {
            int node = preorder[i];
            if (node != 0) size[newParent[node]] += size[node];
        }
        return size;
    }
}
