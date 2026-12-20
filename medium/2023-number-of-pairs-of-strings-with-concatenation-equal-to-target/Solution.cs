public class Solution
{
    public int NumOfPairs(string[] nums, string target)
    {
        var count = new Dictionary<string, int>();
        foreach (var s in nums) count[s] = count.GetValueOrDefault(s) + 1;
        int pairs = 0;
        foreach (var s in nums)
        {
            if (target.StartsWith(s, StringComparison.Ordinal))
            {
                string rest = target.Substring(s.Length);
                // partners are the other strings equal to the remaining suffix
                pairs += count.GetValueOrDefault(rest) - (rest == s ? 1 : 0);
            }
        }
        return pairs;
    }
}
