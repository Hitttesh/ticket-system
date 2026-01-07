import { Link } from "react-router-dom";

const TicketList = ({ tickets = [] }) => {
  if (!tickets.length) {
    return (
      <div className="bg-white shadow rounded-xl p-6 text-center text-gray-500">
        No tickets yet.
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-xl overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-gray-500 uppercase">
          <tr>
            <th className="px-6 py-3 text-left">Title</th>
            <th className="px-6 py-3 text-left">Status</th>
            <th className="px-6 py-3 text-left">Created</th>
          </tr>
        </thead>

        <tbody className="text-gray-700">
          {tickets.map((t) => (
            <tr
              key={t.id}
              className="border-t hover:bg-gray-50 transition-colors duration-150"
            >
              {/* ===== Title + Ticket Code ===== */}
              <td className="px-6 py-4 align-top">
                <Link to={`/tickets/${t.id}`} className="block">
                  <div className="text-slate-900 font-medium hover:text-indigo-600">
                    {t.title?.length > 60
                      ? t.title.slice(0, 60) + "..."
                      : t.title}
                  </div>
                </Link>

                {/* ✅ Ticket Tracking Code (DB generated) */}
                <div className="mt-1 text-xs text-slate-400">
                  <span className="font-mono text-slate-500">
                    {t.ticket_code}
                  </span>
                </div>
              </td>

              {/* ===== Status ===== */}
              <td className="px-6 py-4 align-top">
                <span
                  className={`px-3 py-1 text-xs rounded-lg inline-flex items-center font-medium
                    ${t.status === "OPEN" ? "bg-green-100 text-green-700" : ""}
                    ${t.status === "RESOLVED" ? "bg-blue-100 text-blue-700" : ""}
                    ${t.status === "CLOSED" ? "bg-gray-200 text-gray-700" : ""}
                  `}
                >
                  {t.status}
                </span>
              </td>

              {/* ===== Created At ===== */}
              <td className="px-6 py-4 align-top text-sm text-slate-500">
                {new Date(t.created_at).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TicketList;
