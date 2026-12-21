public class Solution
{
    public int[] NumberGame(int[] nums)
    {
        var arr = (int[])nums.Clone();
        Array.Sort(arr);
        // each round removes the two smallest; the larger one is appended first
        for (int i = 0; i < arr.Length; i += 2)
            (arr[i], arr[i + 1]) = (arr[i + 1], arr[i]);
        return arr;
    }
}
