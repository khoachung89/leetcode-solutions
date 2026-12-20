public class Solution
{
    public int Maximum69Number(int num)
    {
        // Turning the most significant 6 into a 9 gives the largest gain.
        int place = 1, best = -1;
        for (int n = num; n > 0; n /= 10)
        {
            if (n % 10 == 6) best = place; // keeps the highest 6 seen so far
            place *= 10;
        }
        return best > 0 ? num + 3 * best : num;
    }
}
