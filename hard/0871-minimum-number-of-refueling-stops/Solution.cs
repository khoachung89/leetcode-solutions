public class Solution
{
    public int MinRefuelStops(int target, int startFuel, int[][] stations)
    {
        // reach = farthest position we can get to (long: the fuel can add up past int range).
        // The priority queue holds fuel of passed, unused stations; negated priority makes it a max-heap.
        var heap = new PriorityQueue<int, int>();
        long reach = startFuel;
        int stops = 0;
        int i = 0;
        while (reach < target)
        {
            while (i < stations.Length && stations[i][0] <= reach)
            {
                heap.Enqueue(stations[i][1], -stations[i][1]);
                i++;
            }
            if (heap.Count == 0) return -1;
            reach += heap.Dequeue(); // take the biggest tank we passed
            stops++;
        }
        return stops;
    }
}
