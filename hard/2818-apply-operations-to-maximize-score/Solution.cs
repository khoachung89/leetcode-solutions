public class Solution
{
    private const long MOD = 1_000_000_007;

    private static long PowMod(long b, long e)
    {
        b %= MOD;
        long r = 1;
        while (e > 0)
        {
            if ((e & 1) == 1) r = r * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return r;
    }

    public int MaximumScore(IList<int> nums, int k)
    {
        int n = nums.Count;
        int top = nums.Max();
        // Sieve: score[v] = number of distinct primes dividing v.
        var score = new int[top + 1];
        for (int p = 2; p <= top; p++)
            if (score[p] == 0)
                for (int q = p; q <= top; q += p) score[q]++;
        var s = new int[n];
        for (int i = 0; i < n; i++) s[i] = score[nums[i]];
        // left[i]: nearest index to the left with score >= s[i] (it would win the tie).
        // right[i]: nearest index to the right with score > s[i].
        var left = new int[n];
        var right = new int[n];
        Array.Fill(right, n);
        var stack = new Stack<int>();
        for (int i = 0; i < n; i++)
        {
            while (stack.Count > 0 && s[stack.Peek()] < s[i]) right[stack.Pop()] = i;
            left[i] = stack.Count > 0 ? stack.Peek() : -1;
            stack.Push(i);
        }
        var order = Enumerable.Range(0, n).OrderByDescending(i => nums[i]).ToArray();
        long result = 1;
        long remaining = k;
        foreach (int i in order)
        {
            if (remaining == 0) break;
            // Number of subarrays in which nums[i] is the chosen element.
            long take = Math.Min(remaining, (long)(i - left[i]) * (right[i] - i));
            result = result * PowMod(nums[i], take) % MOD;
            remaining -= take;
        }
        return (int)result;
    }
}
