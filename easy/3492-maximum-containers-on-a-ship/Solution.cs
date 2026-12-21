public class Solution
{
    public int MaxContainers(int n, int w, int maxWeight)
    {
        // limited both by the number of cells and by the weight capacity
        return Math.Min(n * n, maxWeight / w);
    }
}
