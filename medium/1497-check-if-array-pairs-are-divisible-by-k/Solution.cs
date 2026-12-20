public class Solution
{
    public bool CanArrange(int[] arr, int k)
    {
        var count = new int[k];
        foreach (int x in arr) count[((x % k) + k) % k]++;
        if (count[0] % 2 != 0) return false;
        for (int r = 1; r <= k / 2; r++)
        {
            if (r == k - r)
            {
                if (count[r] % 2 != 0) return false;
            }
            else if (count[r] != count[k - r])
            {
                return false;
            }
        }
        return true;
    }
}
