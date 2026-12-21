public class Solution
{
    public int FurthestDistanceFromOrigin(string moves)
    {
        int left = 0, right = 0;
        foreach (char c in moves)
        {
            if (c == 'L') left++;
            else if (c == 'R') right++;
        }
        int free = moves.Length - left - right;
        // Send every '_' in the direction that is already winning.
        return Math.Abs(left - right) + free;
    }
}
