public class MyLinkedList
{
    private class Node
    {
        public int Val;
        public Node Next;
        public Node(int val = 0, Node next = null) { Val = val; Next = next; }
    }

    private readonly Node dummy = new(); // sentinel before index 0, so inserting at the front is not a special case
    private int size;

    // Node just before position index (the sentinel for index 0).
    private Node Before(int index)
    {
        var node = dummy;
        for (int i = 0; i < index; i++) node = node.Next;
        return node;
    }

    public int Get(int index)
    {
        if (index < 0 || index >= size) return -1;
        return Before(index).Next.Val;
    }

    public void AddAtHead(int val) => AddAtIndex(0, val);

    public void AddAtTail(int val) => AddAtIndex(size, val);

    public void AddAtIndex(int index, int val)
    {
        if (index < 0 || index > size) return; // index == size means append
        var prev = Before(index);
        prev.Next = new Node(val, prev.Next);
        size++;
    }

    public void DeleteAtIndex(int index)
    {
        if (index < 0 || index >= size) return;
        var prev = Before(index);
        prev.Next = prev.Next.Next;
        size--;
    }
}
