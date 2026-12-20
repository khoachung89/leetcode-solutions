public class Solution
{
    public bool CanMakeArithmeticProgression(int[] arr)
    {
        var a = (int[])arr.Clone();
        Array.Sort(a);
        int step = a[1] - a[0];
        for (int i = 2; i < a.Length; i++)
        {
            if (a[i] - a[i - 1] != step) return false;
        }
        return true;
    }
}
