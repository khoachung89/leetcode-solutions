public class Solution
{
    public int FurthestBuilding(int[] heights, int bricks, int ladders)
    {
        var climbs = new PriorityQueue<int, int>(); // the climbs currently covered by ladders
        for (int i = 0; i < heights.Length - 1; i++)
        {
            int d = heights[i + 1] - heights[i];
            if (d <= 0) continue;
            climbs.Enqueue(d, d);
            if (climbs.Count > ladders)
            {
                bricks -= climbs.Dequeue(); // the smallest climb is paid with bricks
                if (bricks < 0) return i;
            }
        }
        return heights.Length - 1;
    }
}
