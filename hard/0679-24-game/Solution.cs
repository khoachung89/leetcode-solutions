public class Solution
{
    private const double Eps = 1e-6;

    public bool JudgePoint24(int[] cards)
    {
        return Solve(cards.Select(c => (double)c).ToList());
    }

    private static bool Solve(List<double> nums)
    {
        if (nums.Count == 1) return Math.Abs(nums[0] - 24) < Eps;
        // Pick any two numbers, replace them by one result, recurse on the shorter list.
        for (int i = 0; i < nums.Count; i++)
        {
            for (int j = i + 1; j < nums.Count; j++)
            {
                double a = nums[i], b = nums[j];
                var rest = new List<double>();
                for (int k = 0; k < nums.Count; k++) if (k != i && k != j) rest.Add(nums[k]);
                var results = new List<double> { a + b, a - b, b - a, a * b };
                if (Math.Abs(b) > Eps) results.Add(a / b);
                if (Math.Abs(a) > Eps) results.Add(b / a);
                foreach (double r in results)
                {
                    rest.Add(r);
                    if (Solve(rest)) return true;
                    rest.RemoveAt(rest.Count - 1);
                }
            }
        }
        return false;
    }
}
