public class Solution
{
    public bool CanAliceWin(int[] nums)
    {
        int single = 0, dbl = 0;
        foreach (int x in nums)
        {
            if (x < 10) single += x;
            else dbl += x;
        }
        // Alice takes the larger group; she loses only when the two are equal
        return single != dbl;
    }
}
