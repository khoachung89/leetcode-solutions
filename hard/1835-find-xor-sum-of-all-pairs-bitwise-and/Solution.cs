public class Solution
{
    public int GetXORSum(int[] arr1, int[] arr2)
    {
        int x1 = 0;
        foreach (int a in arr1) x1 ^= a;
        int x2 = 0;
        foreach (int b in arr2) x2 ^= b;
        // AND distributes over XOR: XOR of all (a & b) = (XOR arr1) & (XOR arr2)
        return x1 & x2;
    }
}
