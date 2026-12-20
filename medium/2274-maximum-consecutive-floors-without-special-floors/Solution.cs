public class Solution
{
    public int MaxConsecutive(int bottom, int top, int[] special)
    {
        var floors = (int[])special.Clone();
        Array.Sort(floors);
        // Gaps below the first special floor and above the last one.
        int best = Math.Max(floors[0] - bottom, top - floors[floors.Length - 1]);
        // Gaps strictly between two neighbouring special floors.
        for (int i = 1; i < floors.Length; i++)
        {
            best = Math.Max(best, floors[i] - floors[i - 1] - 1);
        }
        return best;
    }
}
