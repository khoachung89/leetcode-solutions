public class Solution
{
    public int GenerateKey(int num1, int num2, int num3)
    {
        int key = 0, place = 1;
        for (int i = 0; i < 4; i++)
        {
            // the four digits, from the ones place upwards
            key += Math.Min(num1 % 10, Math.Min(num2 % 10, num3 % 10)) * place;
            num1 /= 10;
            num2 /= 10;
            num3 /= 10;
            place *= 10;
        }
        return key;
    }
}
