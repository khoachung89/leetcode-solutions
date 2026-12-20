public class Solution
{
    public int MaxCandies(int[] status, int[] candies, int[][] keys, int[][] containedBoxes, int[] initialBoxes)
    {
        int n = status.Length;
        var hasBox = new bool[n];  // we hold the box
        var canOpen = new bool[n]; // open already, or we hold its key
        var opened = new bool[n];  // already pushed to the queue
        for (int i = 0; i < n; i++) canOpen[i] = status[i] == 1;
        var queue = new Queue<int>();

        void TryOpen(int b)
        {
            if (hasBox[b] && canOpen[b] && !opened[b])
            {
                opened[b] = true;
                queue.Enqueue(b);
            }
        }

        foreach (int b in initialBoxes)
        {
            hasBox[b] = true;
            TryOpen(b);
        }
        int total = 0;
        while (queue.Count > 0)
        {
            int b = queue.Dequeue();
            total += candies[b];
            foreach (int k in keys[b]) // a key may unlock a box we already hold
            {
                canOpen[k] = true;
                TryOpen(k);
            }
            foreach (int inner in containedBoxes[b]) // a found box may already be unlockable
            {
                hasBox[inner] = true;
                TryOpen(inner);
            }
        }
        return total;
    }
}
