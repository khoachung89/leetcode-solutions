public class Solution
{
    public int LargestInteger(int n, int s)
    {
        if (s > 9 * n) return -1;
        // Use all n digits and put as many 9s as possible at the front.
        int result = 0;
        for (int i = 0; i < n; i++)
        {
            int digit = Math.Min(9, s);
            result = result * 10 + digit;
            s -= digit;
        }
        return result;
    }
}
