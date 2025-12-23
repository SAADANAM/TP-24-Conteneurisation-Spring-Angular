// Utility function to compare objects by their id property
export function compareWithIds(firstObject: any, secondObject: any) {
  return firstObject && secondObject && firstObject.id === secondObject.id;
}
