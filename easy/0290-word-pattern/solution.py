class Solution:
    def wordPattern(self, pattern: str, s: str) -> bool:
        words = s.split()
        if len(words) != len(pattern):
            return False
        # The mapping must be a bijection, so check it in both directions.
        char_to_word = {}
        word_to_char = {}
        for ch, word in zip(pattern, words):
            if char_to_word.setdefault(ch, word) != word:
                return False
            if word_to_char.setdefault(word, ch) != ch:
                return False
        return True
