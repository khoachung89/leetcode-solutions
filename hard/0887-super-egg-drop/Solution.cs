public class Solution
{
    public int SuperEggDrop(int k, int n)
    {
        // cover[j] = most floors we can fully resolve with j eggs and the moves made so far.
        // long: values never pass n by much, but the update adds two near-n numbers.
        var cover = new long[k + 1];
        int moves = 0;
        while (cover[k] < n)
        {
            moves++;
            // One more move: drop once; breaking leaves j-1 eggs below, surviving leaves j eggs above.
            for (int j = k; j > 0; j--) cover[j] = cover[j - 1] + cover[j] + 1;
        }
        return moves;
    }
}
