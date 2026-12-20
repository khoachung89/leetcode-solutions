public class Solution
{
    public IList<int> PathInZigZagTree(int label)
    {
        long levelStart = 1;
        while (levelStart * 2 <= label) levelStart *= 2; // first label of label's row
        var path = new List<int>();
        long cur = label;
        while (cur >= 1)
        {
            path.Add((int)cur);
            long levelEnd = levelStart * 2 - 1;
            // mirror the label inside its row, then take the ordinary parent
            cur = (levelStart + levelEnd - cur) / 2;
            levelStart /= 2;
        }
        path.Reverse();
        return path;
    }
}
