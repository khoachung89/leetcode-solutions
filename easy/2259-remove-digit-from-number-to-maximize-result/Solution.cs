public class Solution
{
    public string RemoveDigit(string number, char digit)
    {
        int last = -1;
        for (int i = 0; i < number.Length; i++)
        {
            if (number[i] != digit) continue;
            last = i;
            // Removing it lets a bigger digit move left: best possible gain, take it now.
            if (i + 1 < number.Length && number[i + 1] > number[i]) break;
        }
        return number.Remove(last, 1);
    }
}
