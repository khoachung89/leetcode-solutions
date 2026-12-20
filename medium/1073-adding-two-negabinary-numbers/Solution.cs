public class Solution
{
    public int[] AddNegabinary(int[] arr1, int[] arr2)
    {
        // Column addition from the least significant digit. A column total s
        // (from -1 to 3) is written as bit + (-2) * carry, so the bit is s & 1
        // and the carry into the next column is -(s >> 1).
        int i = arr1.Length - 1, j = arr2.Length - 1, carry = 0;
        var digits = new List<int>(); // least significant first
        while (i >= 0 || j >= 0 || carry != 0)
        {
            int s = carry;
            if (i >= 0) s += arr1[i--];
            if (j >= 0) s += arr2[j--];
            digits.Add(s & 1);
            carry = -(s >> 1);
        }
        while (digits.Count > 1 && digits[digits.Count - 1] == 0) digits.RemoveAt(digits.Count - 1); // leading zeros
        digits.Reverse();
        return digits.ToArray();
    }
}
