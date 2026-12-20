public class Solution
{
    public int MaxTurbulenceSize(int[] arr)
    {
        // up / down: length of the longest turbulent subarray ending at i whose last step goes up / down.
        int up = 1, down = 1, best = 1;
        for (int i = 1; i < arr.Length; i++)
        {
            if (arr[i] > arr[i - 1])
            {
                up = down + 1;
                down = 1;
            }
            else if (arr[i] < arr[i - 1])
            {
                down = up + 1;
                up = 1;
            }
            else
            {
                up = down = 1;
            }
            best = Math.Max(best, Math.Max(up, down));
        }
        return best;
    }
}
