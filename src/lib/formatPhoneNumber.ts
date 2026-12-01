export function formatPhoneNumber(phoneNumber: number): string {
  const phoneStr = phoneNumber.toString();
  const areaCode = phoneStr.slice(0, 3);
  const firstPart = phoneStr.slice(3, 6);
  const secondPart = phoneStr.slice(6, 10);
  return `(${areaCode}) ${firstPart}-${secondPart}`;
}
