public class Solution
{
    public bool[] FindAnswer(int[] parent, string s)
    {
        int n = parent.Length;
        var children = new List<int>[n];
        for (int i = 0; i < n; i++) children[i] = new List<int>();
        for (int i = 1; i < n; i++) children[parent[i]].Add(i); // added in increasing order
        // One post-order walk from the root; every subtree is a contiguous block of it.
        var order = new char[n];
        int len = 0;
        var start = new int[n];
        var end = new int[n];
        var stack = new Stack<(int node, int idx)>();
        stack.Push((0, 0));
        while (stack.Count > 0)
        {
            var (node, idx) = stack.Pop();
            if (idx == 0) start[node] = len;
            if (idx < children[node].Count)
            {
                stack.Push((node, idx + 1));
                stack.Push((children[node][idx], 0));
            }
            else
            {
                order[len++] = s[node];
                end[node] = len - 1;
            }
        }
        // Manacher on t = #c#c#...#: rad[c] = length of the longest palindrome centred at c.
        int m = 2 * n + 1;
        var t = new char[m];
        for (int i = 0; i < m; i++) t[i] = i % 2 == 0 ? '#' : order[i / 2];
        var rad = new int[m];
        int center = 0, right = 0;
        for (int i = 0; i < m; i++)
        {
            int r = i < right ? Math.Min(rad[2 * center - i], right - i) : 0;
            while (i - r - 1 >= 0 && i + r + 1 < m && t[i - r - 1] == t[i + r + 1]) r++;
            rad[i] = r;
            if (i + r > right)
            {
                center = i;
                right = i + r;
            }
        }
        var ans = new bool[n];
        for (int v = 0; v < n; v++) ans[v] = rad[start[v] + end[v] + 1] >= end[v] - start[v] + 1;
        return ans;
    }
}
