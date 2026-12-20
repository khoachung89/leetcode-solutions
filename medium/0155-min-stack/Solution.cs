public class MinStack
{
    // Each entry stores the value and the minimum of the stack up to and including it.
    private readonly Stack<(int Val, int Min)> items = new();

    public MinStack() { }

    public void Push(int val)
    {
        int currentMin = items.Count > 0 ? Math.Min(val, items.Peek().Min) : val;
        items.Push((val, currentMin));
    }

    public void Pop() => items.Pop();

    public int Top() => items.Peek().Val;

    public int GetMin() => items.Peek().Min;
}
