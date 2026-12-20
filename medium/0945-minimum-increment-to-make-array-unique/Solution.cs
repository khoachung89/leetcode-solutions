public class Solution
{
    public int MinIncrementForUnique(int[] nums)
    {
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        long moves = 0;
        long need = 0; // smallest value still free for the next number
        foreach (int x in sorted)
        {
            if (need < x) need = x;
            moves += need - x; // raise x up to the first free value
            need++;
        }
        return (int)moves;
    }
}
