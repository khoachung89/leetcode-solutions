public class Solution
{
    public int[] DeckRevealedIncreasing(int[] deck)
    {
        int n = deck.Length;
        var sorted = (int[])deck.Clone();
        Array.Sort(sorted);
        // Simulate the reveal process on positions 0..n-1 to learn the order
        // in which positions get revealed; give them the cards in sorted order.
        var queue = new Queue<int>(Enumerable.Range(0, n));
        var result = new int[n];
        foreach (int card in sorted)
        {
            result[queue.Dequeue()] = card; // this position is revealed next
            if (queue.Count > 0) queue.Enqueue(queue.Dequeue()); // the next top goes to the bottom
        }
        return result;
    }
}
