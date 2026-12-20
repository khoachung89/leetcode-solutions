/* The isBadVersion API is defined in the parent class VersionControl (tools/cs/Structures.cs):
      bool IsBadVersion(int version); */
public class Solution : VersionControl
{
    public int FirstBadVersion(int n)
    {
        int lo = 1, hi = n; // the first bad version is always inside [lo, hi]
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2; // no overflow, unlike (lo + hi) / 2
            if (IsBadVersion(mid)) hi = mid; // mid may be the first bad one
            else lo = mid + 1; // everything up to mid is good
        }
        return lo;
    }
}
