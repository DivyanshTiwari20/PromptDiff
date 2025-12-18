
export interface DiffPart {
  type: 'added' | 'removed' | 'unchanged';
  value: string;
}

export const computeDiff = (oldText: string, newText: string): DiffPart[] => {
  // Very basic word-level diffing implementation for demonstration
  // In a production app, we would use a more robust library like 'diff' package
  const oldWords = oldText.split(/(\s+)/);
  const newWords = newText.split(/(\s+)/);
  
  const diff: DiffPart[] = [];
  let i = 0;
  let j = 0;

  while (i < oldWords.length || j < newWords.length) {
    if (i < oldWords.length && j < newWords.length && oldWords[i] === newWords[j]) {
      diff.push({ type: 'unchanged', value: oldWords[i] });
      i++;
      j++;
    } else {
      // Look ahead for matches
      let found = false;
      for (let k = 1; k < 5; k++) {
        if (i + k < oldWords.length && oldWords[i + k] === newWords[j]) {
          for (let l = 0; l < k; l++) {
            diff.push({ type: 'removed', value: oldWords[i + l] });
          }
          i += k;
          found = true;
          break;
        }
        if (j + k < newWords.length && oldWords[i] === newWords[j + k]) {
          for (let l = 0; l < k; l++) {
            diff.push({ type: 'added', value: newWords[j + l] });
          }
          j += k;
          found = true;
          break;
        }
      }
      
      if (!found) {
        if (i < oldWords.length) diff.push({ type: 'removed', value: oldWords[i++] });
        if (j < newWords.length) diff.push({ type: 'added', value: newWords[j++] });
      }
    }
  }

  return diff;
};
