public class MyStack
{
    // One queue whose front is always the top of the stack.
    private readonly Queue<int> q = new();

    public MyStack() { }

    public void Push(int x)
    {
        q.Enqueue(x);
        // Rotate the older items behind x so x comes out first.
        for (int i = 0; i < q.Count - 1; i++) q.Enqueue(q.Dequeue());
    }

    public int Pop() => q.Dequeue();

    public int Top() => q.Peek();

    public bool Empty() => q.Count == 0;
}
