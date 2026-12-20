public class LockingTree
{
    private readonly int[] parent;
    private readonly int[] locked; // user id holding the lock, 0 when free
    private readonly List<int>[] children;

    public LockingTree(int[] parent)
    {
        this.parent = parent;
        locked = new int[parent.Length];
        children = new List<int>[parent.Length];
        for (int i = 0; i < parent.Length; i++) children[i] = new List<int>();
        for (int node = 1; node < parent.Length; node++) children[parent[node]].Add(node);
    }

    public bool Lock(int num, int user)
    {
        if (locked[num] != 0) return false;
        locked[num] = user;
        return true;
    }

    public bool Unlock(int num, int user)
    {
        if (locked[num] != user) return false;
        locked[num] = 0;
        return true;
    }

    public bool Upgrade(int num, int user)
    {
        if (locked[num] != 0) return false;
        for (int p = parent[num]; p != -1; p = parent[p])
            if (locked[p] != 0) return false;
        // unlock every locked descendant; remember whether there was one
        bool found = false;
        var stack = new Stack<int>(children[num]);
        while (stack.Count > 0)
        {
            int node = stack.Pop();
            if (locked[node] != 0)
            {
                locked[node] = 0;
                found = true;
            }
            foreach (int child in children[node]) stack.Push(child);
        }
        if (!found) return false;
        locked[num] = user;
        return true;
    }
}
