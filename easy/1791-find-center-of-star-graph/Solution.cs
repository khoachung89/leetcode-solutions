public class Solution
{
    public int FindCenter(int[][] edges)
    {
        int a = edges[0][0], b = edges[0][1];
        // The center lies on every edge, so it is the endpoint shared by the first two.
        return a == edges[1][0] || a == edges[1][1] ? a : b;
    }
}
