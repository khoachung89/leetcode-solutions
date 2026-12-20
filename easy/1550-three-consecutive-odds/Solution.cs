public class Solution
{
    public bool ThreeConsecutiveOdds(int[] arr)
    {
        int run = 0; // length of the current run of odd numbers
        foreach (int x in arr)
        {
            run = x % 2 != 0 ? run + 1 : 0;
            if (run == 3) return true;
        }
        return false;
    }
}
