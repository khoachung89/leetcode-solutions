public class Solution
{
    public int CountPoints(string rings)
    {
        var masks = new int[10]; // colours seen on each rod, one bit per colour
        for (int i = 0; i < rings.Length; i += 2)
        {
            int bit = rings[i] == 'R' ? 1 : rings[i] == 'G' ? 2 : 4;
            masks[rings[i + 1] - '0'] |= bit;
        }
        return masks.Count(m => m == 7);
    }
}
