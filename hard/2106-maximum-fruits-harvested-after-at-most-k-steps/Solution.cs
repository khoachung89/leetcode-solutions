public class Solution
{
    public int MaxTotalFruits(int[][] fruits, int startPos, int k)
    {
        // cover [left, right] from startPos: walk the whole span once,
        // plus the trip from startPos to whichever end is nearer
        int Steps(int left, int right) =>
            right - left + Math.Min(Math.Abs(startPos - left), Math.Abs(right - startPos));

        int best = 0, window = 0, l = 0;
        for (int r = 0; r < fruits.Length; r++)
        {
            window += fruits[r][1];
            while (l <= r && Steps(fruits[l][0], fruits[r][0]) > k)
            {
                window -= fruits[l][1];
                l++;
            }
            best = Math.Max(best, window);
        }
        return best;
    }
}
