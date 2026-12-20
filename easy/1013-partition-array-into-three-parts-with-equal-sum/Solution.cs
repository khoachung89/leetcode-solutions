public class Solution
{
    public bool CanThreePartsEqualSum(int[] arr)
    {
        int total = arr.Sum();
        if (total % 3 != 0) return false;
        int target = total / 3;
        int parts = 0, running = 0;
        for (int i = 0; i < arr.Length - 1; i++) // the last part must keep at least one element
        {
            running += arr[i];
            if (running == target)
            {
                parts++;
                running = 0;
                if (parts == 2) return true; // the rest sums to target automatically
            }
        }
        return false;
    }
}
