public class Solution
{
    public int MinNumberOperations(int[] target)
    {
        int ops = target[0];
        for (int i = 1; i < target.Length; i++)
        {
            if (target[i] > target[i - 1]) ops += target[i] - target[i - 1]; // each rise needs new layers to start here
        }
        return ops;
    }
}
