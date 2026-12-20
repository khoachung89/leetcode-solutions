public class Solution
{
    public int ShortestSequence(int[] rolls, int k)
    {
        var seen = new HashSet<int>();
        int complete = 0; // number of blocks that contain every face 1..k
        foreach (int r in rolls)
        {
            seen.Add(r);
            if (seen.Count == k)
            {
                complete++;
                seen.Clear();
            }
        }
        return complete + 1;
    }
}
