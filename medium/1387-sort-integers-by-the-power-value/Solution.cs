public class Solution
{
    private readonly Dictionary<long, int> memo = new() { [1] = 0 };

    private int Power(long x)
    {
        // Walk until a known value, then fill in the path on the way back.
        var path = new List<long>();
        while (!memo.ContainsKey(x))
        {
            path.Add(x);
            x = x % 2 == 0 ? x / 2 : 3 * x + 1;
        }
        int steps = memo[x];
        for (int i = path.Count - 1; i >= 0; i--) memo[path[i]] = ++steps;
        return steps;
    }

    public int GetKth(int lo, int hi, int k)
    {
        var nums = new List<(int Power, int Value)>();
        for (int v = lo; v <= hi; v++) nums.Add((Power(v), v));
        nums.Sort();
        return nums[k - 1].Value;
    }
}
