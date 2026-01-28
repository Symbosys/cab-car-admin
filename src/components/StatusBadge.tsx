interface StatusBadgeProps {
    status: "Completed" | "Ongoing" | "Upcoming" | string;
  }
  
  const StatusBadge = ({ status }: StatusBadgeProps) => {
    const statusColor =
      status === "Completed"
        ? "bg-green-200 text-green-800"
        : status === "Ongoing"
        ? "bg-yellow-200 text-yellow-800"
        : "bg-blue-200 text-blue-800";
  
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor}`}>
        {status}
      </span>
    );
  };
  
  export default StatusBadge;
  