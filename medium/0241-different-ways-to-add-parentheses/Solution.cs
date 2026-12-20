public class Solution
{
    private List<int> nums;
    private List<char> ops;
    private Dictionary<(int, int), List<int>> memo;

    public IList<int> DiffWaysToCompute(string expression)
    {
        // Tokenise into numbers and operators: nums[0] op[0] nums[1] op[1] ... nums[k].
        nums = new List<int>();
        ops = new List<char>();
        memo = new Dictionary<(int, int), List<int>>();
        int cur = 0;
        foreach (char ch in expression)
        {
            if (char.IsDigit(ch)) cur = cur * 10 + (ch - '0');
            else { nums.Add(cur); ops.Add(ch); cur = 0; }
        }
        nums.Add(cur);
        return new List<int>(Solve(0, nums.Count - 1));
    }

    // All values of the sub-expression nums[lo..hi] under every bracketing.
    private List<int> Solve(int lo, int hi)
    {
        if (lo == hi) return new List<int> { nums[lo] };
        if (memo.TryGetValue((lo, hi), out var cached)) return cached;
        var output = new List<int>();
        for (int k = lo; k < hi; k++) // ops[k] is the last operator applied
        {
            foreach (int a in Solve(lo, k))
            {
                foreach (int b in Solve(k + 1, hi))
                {
                    output.Add(ops[k] switch { '+' => a + b, '-' => a - b, _ => a * b });
                }
            }
        }
        memo[(lo, hi)] = output;
        return output;
    }
}
