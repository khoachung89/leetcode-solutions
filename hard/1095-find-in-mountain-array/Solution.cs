/* This is MountainArray's API interface (the class MountainArray in tools/cs/Structures.cs):
       int Get(int index);  // at most 100 calls
       int Length(); */
public class Solution
{
    public int FindInMountainArray(int target, MountainArray mountainArr)
    {
        int n = mountainArr.Length();
        // 1. the peak: first index whose next element is smaller
        int lo = 0, hi = n - 1;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (mountainArr.Get(mid) < mountainArr.Get(mid + 1)) lo = mid + 1; // still climbing
            else hi = mid;
        }
        int peak = lo;
        // 2. the rising side first, because it holds the smaller index
        int i = Search(mountainArr, target, 0, peak, true);
        return i != -1 ? i : Search(mountainArr, target, peak + 1, n - 1, false);
    }

    private static int Search(MountainArray arr, int target, int lo, int hi, bool rising)
    {
        while (lo <= hi)
        {
            int mid = (lo + hi) / 2;
            int v = arr.Get(mid);
            if (v == target) return mid;
            if ((v < target) == rising) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
}
