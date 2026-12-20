public class Solution
{
    public int LongestMountain(int[] arr)
    {
        int n = arr.Length;
        int best = 0;
        int baseIdx = 0; // possible left foot of a mountain
        while (baseIdx < n)
        {
            int end = baseIdx;
            // climb strictly up
            if (end + 1 < n && arr[end] < arr[end + 1])
            {
                while (end + 1 < n && arr[end] < arr[end + 1]) end++;
                // then strictly down, needs at least one step
                if (end + 1 < n && arr[end] > arr[end + 1])
                {
                    while (end + 1 < n && arr[end] > arr[end + 1]) end++;
                    best = Math.Max(best, end - baseIdx + 1);
                }
            }
            // the right foot can be the next left foot; a flat step moves past it
            baseIdx = Math.Max(end, baseIdx + 1);
        }
        return best;
    }
}
