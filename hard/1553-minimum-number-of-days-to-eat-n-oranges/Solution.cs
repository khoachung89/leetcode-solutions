public class Solution
{
    private readonly Dictionary<int, int> memo = new();

    public int MinDays(int n)
    {
        if (n <= 1) return n;
        if (memo.TryGetValue(n, out int cached)) return cached;
        // eat single oranges until n is divisible, then take the big step
        int res = 1 + Math.Min(n % 2 + MinDays(n / 2), n % 3 + MinDays(n / 3));
        memo[n] = res;
        return res;
    }
}
