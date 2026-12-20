public class Solution
{
    public int EatenApples(int[] apples, int[] days)
    {
        // Batches (rotDay, count), ordered by rotDay: apples are good on days < rotDay.
        var heap = new PriorityQueue<(int rot, int count), int>();
        int n = apples.Length;
        int eaten = 0;
        int day = 0;
        while (day < n || heap.Count > 0)
        {
            if (day < n && apples[day] > 0) heap.Enqueue((day + days[day], apples[day]), day + days[day]);
            while (heap.Count > 0 && heap.Peek().rot <= day) heap.Dequeue(); // rotten
            if (heap.Count == 0)
            {
                day++;
                continue;
            }
            var (rot, count) = heap.Dequeue();
            if (day < n)
            {
                // Eat one from the batch that rots first; put the rest back.
                eaten++;
                day++;
                if (count > 1) heap.Enqueue((rot, count - 1), rot);
            }
            else
            {
                // No new apples arrive: eat from this batch until it rots or runs out.
                int take = Math.Min(count, rot - day);
                eaten += take;
                day += take;
            }
        }
        return eaten;
    }
}
