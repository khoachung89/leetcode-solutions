/* The guess API is defined in the parent class GuessGame (tools/cs/Structures.cs):
      int guess(int num);  // -1: num is higher than the pick, 1: lower, 0: it is the pick */
public class Solution : GuessGame
{
    public int GuessNumber(int n)
    {
        int lo = 1, hi = n; // the pick is always inside [lo, hi]
        while (lo <= hi)
        {
            int mid = lo + (hi - lo) / 2; // no overflow, unlike (lo + hi) / 2
            int answer = guess(mid);
            if (answer == 0) return mid;
            if (answer < 0) hi = mid - 1; // mid is too high
            else lo = mid + 1; // mid is too low
        }
        return -1; // unreachable when 1 <= pick <= n
    }
}
