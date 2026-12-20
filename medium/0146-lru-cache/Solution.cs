public class LRUCache
{
    private class Node
    {
        public int Key, Val;
        public Node Prev, Next;
        public Node(int key = 0, int val = 0) { Key = key; Val = val; }
    }

    private readonly int capacity;
    private readonly Dictionary<int, Node> nodes = new(); // key -> node in the recency list
    // sentinels: head.Next is the most recent entry, tail.Prev the least recent
    private readonly Node head = new();
    private readonly Node tail = new();

    public LRUCache(int capacity)
    {
        this.capacity = capacity;
        head.Next = tail;
        tail.Prev = head;
    }

    private static void Unlink(Node node)
    {
        node.Prev.Next = node.Next;
        node.Next.Prev = node.Prev;
    }

    private void PushFront(Node node)
    {
        node.Prev = head;
        node.Next = head.Next;
        head.Next.Prev = node;
        head.Next = node;
    }

    public int Get(int key)
    {
        if (!nodes.TryGetValue(key, out var node)) return -1;
        Unlink(node);
        PushFront(node); // just used: now the most recent
        return node.Val;
    }

    public void Put(int key, int value)
    {
        if (nodes.TryGetValue(key, out var node))
        {
            node.Val = value;
            Unlink(node);
            PushFront(node);
            return;
        }
        if (nodes.Count == capacity)
        {
            var lru = tail.Prev; // least recently used entry
            Unlink(lru);
            nodes.Remove(lru.Key);
        }
        node = new Node(key, value);
        nodes[key] = node;
        PushFront(node);
    }
}
