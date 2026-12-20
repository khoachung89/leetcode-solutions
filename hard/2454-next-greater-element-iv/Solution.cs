public class Solution
{
    public int[] SecondGreaterElement(int[] nums)
    {
        var ans = new int[nums.Length];
        Array.Fill(ans, -1);
        var first = new List<int>();  // waiting for the first greater element (values decreasing)
        var second = new List<int>(); // saw one greater element, waiting for the second (values decreasing)
        var moved = new List<int>();
        for (int i = 0; i < nums.Length; i++)
        {
            int x = nums[i];
            while (second.Count > 0 && nums[second[^1]] < x)
            {
                ans[second[^1]] = x;
                second.RemoveAt(second.Count - 1);
            }
            moved.Clear();
            while (first.Count > 0 && nums[first[^1]] < x)
            {
                moved.Add(first[^1]);
                first.RemoveAt(first.Count - 1);
            }
            for (int j = moved.Count - 1; j >= 0; j--) second.Add(moved[j]); // keep the decreasing order
            first.Add(i);
        }
        return ans;
    }
}
