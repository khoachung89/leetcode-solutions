public class Solution
{
    public IList<string> FizzBuzz(int n)
    {
        var result = new List<string>(n);
        for (int i = 1; i <= n; i++)
        {
            string word = (i % 3 == 0 ? "Fizz" : "") + (i % 5 == 0 ? "Buzz" : "");
            result.Add(word.Length > 0 ? word : i.ToString());
        }
        return result;
    }
}
