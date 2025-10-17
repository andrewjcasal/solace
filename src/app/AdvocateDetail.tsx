import { Advocate } from "../types/advocate";
import { formatPhoneNumber } from "../lib/formatPhoneNumber";

export default function AdvocateDetail({
  advocate,
  onClose,
}: {
  advocate: Advocate;
  onClose: () => void;
}) {
  return (
    <div className="flex-[0_0_40%] p-4 border border-gray-200 rounded-lg">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-xl font-semibold">
          {advocate.firstName} {advocate.lastName}
        </h2>
        <button
          onClick={onClose}
          className="cursor-pointer text-xl border-none bg-transparent hover:text-gray-600"
        >
          ×
        </button>
      </div>
      <div className="flex flex-col gap-3">
        <div>
          <strong>City:</strong> {advocate.city}
        </div>
        <div>
          <strong>Degree:</strong> {advocate.degree}
        </div>
        <div>
          <strong>Years of Experience:</strong> {advocate.yearsOfExperience}
        </div>
        <div>
          <strong>Phone Number:</strong> {formatPhoneNumber(advocate.phoneNumber)}
        </div>
        <div>
          <strong>Specialties:</strong>
          <ul className="mt-2 pl-5 list-disc">
            {advocate.specialties.map((specialty) => (
              <li key={specialty}>{specialty}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
