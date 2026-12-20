public class Solution
{
    private readonly int n;
    private readonly int total;
    private int left;
    private Dictionary<int, int> moved = new();

    public Solution(int m, int n)
    {
        this.n = n;
        total = m * n;
        Reset();
    }

    public int[] Flip()
    {
        // Cells are numbered 0 .. m*n-1. Think of an array a[] of the free cells whose first `left`
        // entries are the candidates; a[k] is k unless moved, and only moved entries are stored.
        int k = Random.Shared.Next(left);
        left--;
        int cell = moved.TryGetValue(k, out var a) ? a : k;
        // Fisher-Yates step: the last candidate takes slot k, so the chosen cell drops out.
        moved[k] = moved.TryGetValue(left, out var last) ? last : left;
        moved.Remove(left); // slot `left` is no longer a candidate
        return new[] { cell / n, cell % n };
    }

    public void Reset()
    {
        left = total;
        moved = new Dictionary<int, int>();
    }
}
