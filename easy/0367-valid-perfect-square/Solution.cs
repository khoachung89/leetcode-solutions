public class Solution
{
    public bool IsPerfectSquare(int num)
    {
        // sqrt(2^31 - 1) < 46341, so the root (if any) is at most 46340 and mid * mid fits in an int.
        int lo = 1, hi = Math.Min(num, 46340);
        while (lo <= hi)
        {
            int mid = lo + (hi - lo) / 2;
            int sq = mid * mid;
            if (sq == num) return true;
            if (sq < num) lo = mid + 1;
            else hi = mid - 1;
        }
        return false;
    }
}
