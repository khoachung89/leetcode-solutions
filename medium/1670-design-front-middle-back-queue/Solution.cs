public class FrontMiddleBackQueue
{
    // left holds the first floor(n/2) items, right the remaining ceil(n/2).
    private readonly LinkedList<int> left = new();
    private readonly LinkedList<int> right = new();

    public FrontMiddleBackQueue() { }

    private void Balance()
    {
        if (left.Count > right.Count)
        {
            right.AddFirst(left.Last!.Value);
            left.RemoveLast();
        }
        else if (right.Count > left.Count + 1)
        {
            left.AddLast(right.First!.Value);
            right.RemoveFirst();
        }
    }

    public void PushFront(int val)
    {
        left.AddFirst(val);
        Balance();
    }

    public void PushMiddle(int val)
    {
        if (left.Count == right.Count) right.AddFirst(val);
        else left.AddLast(val);
    }

    public void PushBack(int val)
    {
        right.AddLast(val);
        Balance();
    }

    public int PopFront()
    {
        if (right.Count == 0) return -1;
        int val;
        if (left.Count > 0) { val = left.First!.Value; left.RemoveFirst(); }
        else { val = right.First!.Value; right.RemoveFirst(); }
        Balance();
        return val;
    }

    public int PopMiddle()
    {
        if (right.Count == 0) return -1;
        int val;
        if (left.Count == right.Count) { val = left.Last!.Value; left.RemoveLast(); }
        else { val = right.First!.Value; right.RemoveFirst(); }
        return val;
    }

    public int PopBack()
    {
        if (right.Count == 0) return -1;
        int val = right.Last!.Value;
        right.RemoveLast();
        Balance();
        return val;
    }
}
