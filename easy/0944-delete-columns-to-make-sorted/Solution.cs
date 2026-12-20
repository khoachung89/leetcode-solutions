public class Solution
{
    public int MinDeletionSize(string[] strs)
    {
        int deleted = 0;
        for (int c = 0; c < strs[0].Length; c++)
        {
            for (int r = 1; r < strs.Length; r++)
            {
                if (strs[r][c] < strs[r - 1][c]) // this column goes down somewhere
                {
                    deleted++;
                    break;
                }
            }
        }
        return deleted;
    }
}
