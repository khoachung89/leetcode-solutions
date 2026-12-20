public class CustomStack
{
    private readonly int maxSize;
    private readonly List<int> items = new();
    // inc[i] is a pending addition for items[0..i], handed down on pop.
    private readonly List<int> inc = new();

    public CustomStack(int maxSize)
    {
        this.maxSize = maxSize;
    }

    public void Push(int x)
    {
        if (items.Count < maxSize)
        {
            items.Add(x);
            inc.Add(0);
        }
    }

    public int Pop()
    {
        int n = items.Count;
        if (n == 0) return -1;
        int add = inc[n - 1];
        inc.RemoveAt(n - 1);
        if (n > 1) inc[n - 2] += add;
        int value = items[n - 1] + add;
        items.RemoveAt(n - 1);
        return value;
    }

    public void Increment(int k, int val)
    {
        int i = Math.Min(k, items.Count) - 1;
        if (i >= 0) inc[i] += val;
    }
}
