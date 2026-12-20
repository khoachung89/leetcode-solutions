public class Solution
{
    public IList<string> BuildArray(int[] target, int n)
    {
        var ops = new List<string>();
        int cur = 1; // next number the stream will offer
        foreach (int t in target)
        {
            // Numbers we do not want are pushed and popped right away.
            while (cur < t)
            {
                ops.Add("Push");
                ops.Add("Pop");
                cur++;
            }
            ops.Add("Push");
            cur++;
        }
        return ops;
    }
}
