public class Solution
{
    public string ReverseWords(string s)
    {
        static int Vowels(string w) => w.Count(c => "aeiou".IndexOf(c) >= 0);
        var words = s.Split(' ');
        int target = Vowels(words[0]);
        for (int i = 1; i < words.Length; i++)
        {
            if (Vowels(words[i]) == target)
            {
                var arr = words[i].ToCharArray();
                Array.Reverse(arr);
                words[i] = new string(arr);
            }
        }
        return string.Join(" ", words);
    }
}
