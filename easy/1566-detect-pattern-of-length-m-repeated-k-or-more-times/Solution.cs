public class Solution
{
    public bool ContainsPattern(int[] arr, int m, int k)
    {
        int need = m * (k - 1); // matches arr[i] == arr[i + m] needed in a row
        int run = 0;
        for (int i = 0; i + m < arr.Length; i++)
        {
            if (arr[i] == arr[i + m])
            {
                run++;
                if (run >= need) return true;
            }
            else
            {
                run = 0;
            }
        }
        return false;
    }
}
