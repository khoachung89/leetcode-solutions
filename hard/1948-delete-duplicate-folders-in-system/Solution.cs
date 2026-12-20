public class Solution
{
    public IList<IList<string>> DeleteDuplicateFolder(IList<IList<string>> paths)
    {
        // trie of folders, node 0 is the root; a child is always created after its parent,
        // so every child has a larger index than its parent
        var children = new List<Dictionary<string, int>> { new Dictionary<string, int>() };
        var parent = new List<int> { -1 };
        var nameOf = new List<string> { "" };
        foreach (var path in paths)
        {
            int cur = 0;
            foreach (var name in path)
            {
                if (!children[cur].TryGetValue(name, out int next))
                {
                    next = children.Count;
                    children.Add(new Dictionary<string, int>());
                    parent.Add(cur);
                    nameOf.Add(name);
                    children[cur][name] = next;
                }
                cur = next;
            }
        }
        int n = children.Count;

        // bottom-up (decreasing index): id of a subtree shape = sorted (name, child id) pairs
        var shapeId = new Dictionary<string, int>();
        var shapeCount = new List<int>();
        var nodeShape = new int[n];
        for (int v = n - 1; v >= 0; v--)
        {
            var parts = new List<string>();
            foreach (var (name, c) in children[v]) parts.Add(name + ":" + nodeShape[c]);
            parts.Sort(string.CompareOrdinal);
            string key = string.Join(",", parts);
            if (!shapeId.TryGetValue(key, out int sid))
            {
                sid = shapeCount.Count;
                shapeId[key] = sid;
                shapeCount.Add(0);
            }
            shapeCount[sid]++;
            nodeShape[v] = sid;
        }
        int empty = shapeId[""]; // leaves never count as duplicates

        // top-down (increasing index): a folder survives if it is unique and its parent survives
        var result = new List<IList<string>>();
        var fullPath = new List<string>?[n];
        fullPath[0] = new List<string>();
        for (int v = 1; v < n; v++)
        {
            var basePath = fullPath[parent[v]];
            if (basePath == null) continue; // an ancestor was deleted
            int sid = nodeShape[v];
            if (sid != empty && shapeCount[sid] > 1) continue; // deleted together with its subtree
            var path = new List<string>(basePath) { nameOf[v] };
            fullPath[v] = path;
            result.Add(path);
        }
        return result;
    }
}
