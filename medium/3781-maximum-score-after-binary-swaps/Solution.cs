public class Solution
{
    public long MaximumScore(int[] nums, string s)
    {
        // max-heap of values a '1' seen so far could move onto
        var heap = new PriorityQueue<int, int>();
        long score = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            heap.Enqueue(nums[i], -nums[i]);
            if (s[i] == '1') score += heap.Dequeue();
        }
        return score;
    }
}
