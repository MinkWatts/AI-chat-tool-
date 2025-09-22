export function checkHeading(str) {
  // Matches **Your text here**
  return /^\*\*(.*)\*\*$/.test(str);
}

export function replaceHeadingStarts(str) {
  // Removes the starting and ending **
  return str.replace(/^\*\*|\*\*$/g, '');
}
