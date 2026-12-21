public class Solution
{
    public int MinimumPairRemoval(int[] nums)
    {
        var arr = new List<int>(nums);
        bool Unsorted()
        {
            for (int i = 0; i + 1 < arr.Count; i++) if (arr[i] > arr[i + 1]) return true;
            return false;
        }
        int ops = 0;
        while (Unsorted())
        {
            // leftmost adjacent pair with the smallest sum
            int best = 0;
            for (int i = 1; i + 1 < arr.Count; i++)
                if (arr[i] + arr[i + 1] < arr[best] + arr[best + 1]) best = i;
            arr[best] += arr[best + 1];
            arr.RemoveAt(best + 1);
            ops++;
        }
        return ops;
    }
}
