public class Solution
{
    public bool EscapeGhosts(int[][] ghosts, int[] target)
    {
        int mine = Math.Abs(target[0]) + Math.Abs(target[1]);
        // A ghost that reaches the target no later than us can simply wait there.
        foreach (var g in ghosts)
        {
            if (Math.Abs(g[0] - target[0]) + Math.Abs(g[1] - target[1]) <= mine) return false;
        }
        return true;
    }
}
