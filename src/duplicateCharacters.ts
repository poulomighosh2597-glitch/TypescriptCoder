const input = "I love AI Agentic coding";

function findDuplicateCharacters(text: string): string[] {
  const counts = new Map<string, number>();

  for (const char of text.toLowerCase()) {
    if (char >= "a" && char <= "z") {
      counts.set(char, (counts.get(char) ?? 0) + 1);
    }
  }

  const duplicates: string[] = [];

  for (const [character, count] of counts.entries()) {
    if (count > 1) {
      duplicates.push(character);
    }
  }

  return duplicates;
}

console.log("Duplicate characters:", findDuplicateCharacters(input));
