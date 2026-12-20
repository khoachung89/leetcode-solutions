public class Skiplist
{
    private const int MaxLevel = 16; // 2^16 > 5 * 10^4 calls, enough levels for the expected sizes
    private const double P = 0.5;

    private class Node
    {
        public int Val;
        public Node[] Next; // Next[i] = successor on level i
        public Node(int val, int level) { Val = val; Next = new Node[level]; }
    }

    private readonly Node head = new Node(-1, MaxLevel);
    private readonly Random rng = new Random();
    private int level = 1; // number of levels currently in use

    // For every level, the last node whose value is < target.
    private Node[] Predecessors(int target)
    {
        var update = new Node[MaxLevel];
        Array.Fill(update, head);
        var cur = head;
        for (int i = level - 1; i >= 0; i--)
        {
            while (cur.Next[i] != null && cur.Next[i].Val < target) cur = cur.Next[i];
            update[i] = cur;
        }
        return update;
    }

    public bool Search(int target)
    {
        var cand = Predecessors(target)[0].Next[0];
        return cand != null && cand.Val == target;
    }

    public void Add(int num)
    {
        var update = Predecessors(num);
        int lvl = 1;
        while (lvl < MaxLevel && rng.NextDouble() < P) lvl++;
        if (lvl > level) level = lvl;
        var node = new Node(num, lvl);
        for (int i = 0; i < lvl; i++)
        {
            node.Next[i] = update[i].Next[i];
            update[i].Next[i] = node;
        }
    }

    public bool Erase(int num)
    {
        var update = Predecessors(num);
        var node = update[0].Next[0];
        if (node == null || node.Val != num) return false;
        for (int i = 0; i < node.Next.Length; i++)
        {
            if (update[i].Next[i] == node) update[i].Next[i] = node.Next[i];
        }
        while (level > 1 && head.Next[level - 1] == null) level--;
        return true;
    }
}
