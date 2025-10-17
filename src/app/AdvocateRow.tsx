import { Advocate } from "../types/advocate";
import { TableCell, TableRow } from "@/components/ui/table";
import { formatPhoneNumber } from "../lib/formatPhoneNumber";

export default function AdvocateRow({
  advocate,
  isSelected,
  onClick,
}: {
  advocate: Advocate;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <TableRow
      onClick={onClick}
      style={{ cursor: "pointer" }}
      data-state={isSelected ? "selected" : undefined}
    >
      <TableCell>{advocate.firstName}</TableCell>
      <TableCell>{advocate.lastName}</TableCell>
      <TableCell>{advocate.city}</TableCell>
      <TableCell>{advocate.degree}</TableCell>
      <TableCell>{advocate.yearsOfExperience}</TableCell>
      <TableCell>{formatPhoneNumber(advocate.phoneNumber)}</TableCell>
    </TableRow>
  );
}
