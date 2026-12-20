public class Solution
{
    public int CountOperations(int num1, int num2)
    {
        int ops = 0;
        while (num1 != 0 && num2 != 0)
        {
            if (num1 < num2) (num1, num2) = (num2, num1);
            // num1 >= num2: all the repeated subtractions of num2 happen at once.
            ops += num1 / num2;
            num1 %= num2;
        }
        return ops;
    }
}
