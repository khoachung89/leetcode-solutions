public class Solution
{
    public int MaxDivScore(int[] nums, int[] divisors)
    {
        int bestDiv = 0, bestScore = -1;
        foreach (int d in divisors)
        {
            int score = 0;
            foreach (int x in nums) if (x % d == 0) score++;
            // Higher score wins; on a tie the smaller divisor wins.
            if (score > bestScore || (score == bestScore && d < bestDiv)) { bestDiv = d; bestScore = score; }
        }
        return bestDiv;
    }
}
