public class Solution
{
    public int MinimumBoxes(int[] apple, int[] capacity)
    {
        int need = apple.Sum();
        var sorted = capacity.OrderByDescending(c => c); // biggest boxes first
        int boxes = 0;
        foreach (int c in sorted)
        {
            need -= c;
            boxes++;
            if (need <= 0) break;
        }
        return boxes;
    }
}
