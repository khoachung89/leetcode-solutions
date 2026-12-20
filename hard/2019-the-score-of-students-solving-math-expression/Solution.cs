public class Solution
{
    private const int Cap = 1001; // stands for "any value above 1000"

    public int ScoreOfStudents(string s, int[] answers)
    {
        int n = s.Length / 2 + 1;
        var nums = new int[n];
        var ops = new char[n - 1];
        for (int i = 0; i < s.Length; i++)
        {
            if (i % 2 == 0) nums[i / 2] = s[i] - '0';
            else ops[i / 2] = s[i];
        }

        // correct value: multiplication before addition, left to right
        int correct = 0, term = nums[0];
        for (int i = 0; i < ops.Length; i++)
        {
            if (ops[i] == '*') term *= nums[i + 1];
            else
            {
                correct += term;
                term = nums[i + 1];
            }
        }
        correct += term;

        // dp[i, j]: every value nums[i..j] can take under some bracketing, capped at Cap
        var dp = new HashSet<int>[n, n];
        for (int i = 0; i < n; i++)
            for (int j = i; j < n; j++) dp[i, j] = new HashSet<int>();
        for (int i = 0; i < n; i++) dp[i, i].Add(nums[i]);
        for (int len = 2; len <= n; len++)
        {
            for (int i = 0; i + len - 1 < n; i++)
            {
                int j = i + len - 1;
                var cur = dp[i, j];
                for (int k = i; k < j; k++)
                {
                    bool plus = ops[k] == '+';
                    foreach (int a in dp[i, k])
                    {
                        foreach (int b in dp[k + 1, j])
                        {
                            int v = plus ? a + b : a * b; // at most 1001 * 1001, fits in int
                            cur.Add(Math.Min(v, Cap));
                        }
                    }
                }
            }
        }
        var possible = dp[0, n - 1];

        int score = 0;
        foreach (int ans in answers)
        {
            if (ans == correct) score += 5;
            else if (possible.Contains(ans)) score += 2;
        }
        return score;
    }
}
