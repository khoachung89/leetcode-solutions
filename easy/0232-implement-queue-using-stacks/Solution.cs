public class MyQueue
{
    private readonly Stack<int> inbox = new(); // new items are pushed here
    private readonly Stack<int> outbox = new(); // items waiting to leave, oldest on top

    public MyQueue() { }

    public void Push(int x) => inbox.Push(x);

    private void Shift()
    {
        // Only refill when the outbox is empty, so every item is moved at most once.
        if (outbox.Count == 0)
            while (inbox.Count > 0) outbox.Push(inbox.Pop());
    }

    public int Pop()
    {
        Shift();
        return outbox.Pop();
    }

    public int Peek()
    {
        Shift();
        return outbox.Peek();
    }

    public bool Empty() => inbox.Count == 0 && outbox.Count == 0;
}
