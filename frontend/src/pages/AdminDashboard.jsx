import { useEffect, useState } from "react";
import { listAllTickets, resolveTicket, getTicketById } from "../api/ticketApi";

const AdminDashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);
  const [ticketDetails, setTicketDetails] = useState({});
  const [openTicket, setOpenTicket] = useState(null);
  const [response, setResponse] = useState("");
  const [error, setError] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      const data = await listAllTickets();
      setTickets(data);
    } catch {
      setError("Failed to load tickets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const toggleExpand = async (ticket) => {
    if (expandedId === ticket.id) {
      setExpandedId(null);
      return;
    }

    setExpandedId(ticket.id);

    if (ticketDetails[ticket.id]) return;

    try {
      const full = await getTicketById(ticket.id);
      setTicketDetails((prev) => ({ ...prev, [ticket.id]: full }));
    } catch {
      setTicketDetails((prev) => ({
        ...prev,
        [ticket.id]: { error: "Failed to load details" },
      }));
    }
  };

  const openModal = (ticket) => {
    setOpenTicket(ticket);
    setResponse("");
    setError(null);
  };

  const handleResolve = async () => {
    if (!openTicket) return;
    try {
      await resolveTicket(openTicket.id, response);
      setOpenTicket(null);
      await load();
    } catch {
      setError("Failed to resolve ticket");
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Admin — Tickets</h1>
        <button
          onClick={load}
          className="px-4 py-2 border rounded-md text-sm hover:bg-slate-100 transition"
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="text-center py-10 text-slate-500">Loading…</div>
      ) : tickets.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow text-center text-slate-600">
          No tickets found.
        </div>
      ) : (
        <div className="space-y-4">
          {tickets.map((t) => {
            const isExpanded = expandedId === t.id;
            const details = ticketDetails[t.id];

            return (
              <div
                key={t.id}
                className="bg-white rounded-lg border shadow-sm hover:shadow-md transition"
              >
                {/* Header */}
                <div
                  className="flex items-center justify-between p-5 cursor-pointer"
                  onClick={() => toggleExpand(t)}
                >
                  <div>
                    <div className="text-lg font-semibold">{t.title}</div>
                    <div className="text-sm text-slate-500 mt-1 flex gap-3">
                      {/* ✅ Single source of truth: ticket_code */}
                      <span className="font-mono text-xs text-slate-400">
                        {t.ticket_code}
                      </span>
                      <span>{new Date(t.created_at).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 text-xs font-medium rounded border ${
                        t.status === "OPEN"
                          ? "bg-green-50 text-green-700 border-green-200"
                          : t.status === "RESOLVED"
                          ? "bg-blue-50 text-blue-700 border-blue-200"
                          : "bg-gray-100 text-gray-600 border-gray-200"
                      }`}
                    >
                      {t.status}
                    </span>

                    {t.status !== "CLOSED" && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openModal(t);
                        }}
                        className="px-4 py-2 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700"
                      >
                        Resolve
                      </button>
                    )}
                  </div>
                </div>

                {/* Expanded */}
                <div
                  className={`px-5 pb-5 overflow-hidden transition-all ${
                    isExpanded ? "max-h-[1000px]" : "max-h-0"
                  }`}
                >
                  {details?.error && (
                    <div className="text-sm text-red-600">{details.error}</div>
                  )}

                  {!details && isExpanded && (
                    <div className="text-sm text-slate-500">
                      Loading details…
                    </div>
                  )}

                  {details && !details.error && (
                    <div className="space-y-4">
                      {details.messages?.length ? (
                        <div className="bg-slate-50 rounded p-4 text-sm space-y-3">
                          {details.messages
                            .sort(
                              (a, b) =>
                                new Date(a.created_at) -
                                new Date(b.created_at)
                            )
                            .map((m, idx) => (
                              <div key={idx}>
                                <div className="text-xs text-slate-400 mb-1">
                                  {new Date(m.created_at).toLocaleString()}
                                </div>
                                <div className="whitespace-pre-line">
                                  {m.message}
                                </div>
                              </div>
                            ))}
                        </div>
                      ) : (
                        <div className="text-sm text-slate-500">
                          No messages.
                        </div>
                      )}

                      <div className="text-xs text-slate-400">
                        User ID: {details.user_id}
                        {details.closed_at && (
                          <>
                            {" "}
                            • Closed:{" "}
                            {new Date(details.closed_at).toLocaleString()}
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Resolve Modal */}
      {openTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white w-full max-w-lg p-6 rounded-lg shadow-xl">
            <h2 className="text-xl font-semibold mb-2">Resolve Ticket</h2>
            <p className="text-sm text-slate-600 mb-4">
              {openTicket.title}
            </p>

            <textarea
              rows={5}
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              className="w-full border rounded p-3 mb-3"
              placeholder="Resolution message…"
            />

            {error && (
              <div className="text-red-600 text-sm mb-2">{error}</div>
            )}

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setOpenTicket(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleResolve}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Mark Resolved
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
