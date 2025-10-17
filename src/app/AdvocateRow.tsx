import { Advocate } from "../types/advocate";
import { TableCell, TableRow } from "@/components/ui/table";

function formatPhoneNumber(phoneNumber: number): string {
  const phoneStr = phoneNumber.toString();
  const areaCode = phoneStr.slice(0, 3);
  const firstPart = phoneStr.slice(3, 6);
  const secondPart = phoneStr.slice(6, 10);
  return `(${areaCode}) ${firstPart}-${secondPart}`;
}

export default function AdvocateRow({ advocate }: { advocate: Advocate }) {
  return (
    <TableRow>
      <TableCell>{advocate.firstName}</TableCell>
      <TableCell>{advocate.lastName}</TableCell>
      <TableCell>{advocate.city}</TableCell>
      <TableCell>{advocate.degree}</TableCell>
      <TableCell>
        {advocate.specialties.map((s) => (
          <div key={s}>{s}</div>
        ))}
      </TableCell>
      <TableCell>{advocate.yearsOfExperience}</TableCell>
      <TableCell>{formatPhoneNumber(advocate.phoneNumber)}</TableCell>
    </TableRow>
  );
}
