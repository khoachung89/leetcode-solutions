public class Solution
{
    public int MaxScore(int[] nums)
    {
        // Largest values first keep every prefix sum as high as possible.
        var sorted = nums.OrderByDescending(x => x).ToArray();
        long total = 0; // up to 10^5 * 10^6: needs 64 bits
        int score = 0;
        foreach (int x in sorted)
        {
            total += x;
            if (total <= 0) break; // later values are no larger, so the sum never turns positive again
            score++;
        }
        return score;
    }
}
