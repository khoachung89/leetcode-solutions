public class Solution
{
    public bool CanReorderDoubled(int[] arr)
    {
        var count = new Dictionary<int, int>();
        foreach (int x in arr) count[x] = count.GetValueOrDefault(x) + 1;
        // Zeros can only pair with each other.
        if (count.GetValueOrDefault(0) % 2 != 0) return false;
        // The value with the smallest absolute value cannot be anyone's double,
        // so it must pair with its own double. Process values in that order.
        foreach (int x in count.Keys.OrderBy(k => Math.Abs(k)).ToList())
        {
            int c = count[x];
            if (x == 0 || c == 0) continue;
            int d = count.GetValueOrDefault(2 * x);
            if (d < c) return false;
            count[2 * x] = d - c;
        }
        return true;
    }
}
