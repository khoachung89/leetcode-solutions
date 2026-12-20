public class Solution
{
    public IList<int> RelocateMarbles(int[] nums, int[] moveFrom, int[] moveTo)
    {
        var occupied = new HashSet<int>(nums);
        for (int i = 0; i < moveFrom.Length; i++)
        {
            occupied.Remove(moveFrom[i]); // every marble at moveFrom[i] leaves together
            occupied.Add(moveTo[i]);
        }
        var result = occupied.ToList();
        result.Sort();
        return result;
    }
}
