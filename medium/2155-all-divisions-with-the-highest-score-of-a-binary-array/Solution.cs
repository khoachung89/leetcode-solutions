public class Solution
{
    public IList<int> MaxScoreIndices(int[] nums)
    {
        // Score at division 0: every 1 is on the right.
        int score = 0;
        foreach (int x in nums) score += x;
        int best = score;
        var result = new List<int> { 0 };
        for (int i = 0; i < nums.Length; i++)
        {
            // Moving nums[i] from the right part to the left part.
            score += nums[i] == 0 ? 1 : -1;
            if (score > best)
            {
                best = score;
                result.Clear();
                result.Add(i + 1);
            }
            else if (score == best)
            {
                result.Add(i + 1);
            }
        }
        return result;
    }
}
