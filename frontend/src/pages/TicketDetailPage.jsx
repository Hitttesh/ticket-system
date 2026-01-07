// src/pages/TicketDetailPage.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { createTicket, getTicketById } from "../api/ticketApi";
import MessageList from "../components/tickets/MessageList";

const TicketDetailPage = () => {
  const { ticketId } = useParams();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reply, setReply] = useState("");
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);

  const loadTicket = async () => {
    try {
      setLoading(true);
      const data = await getTicketById(ticketId);
      setTicket(data);
    } catch {
      setError("Failed to load ticket");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTicket();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ticketId]);

  const handleReply = async (e) => {
    e.preventDefault();
    if (!reply.trim() || ticket.status === "CLOSED") return;

    try {
      setSending(true);
      setError(null);

      // ✅ JSON-based reply (append message)
      await createTicket({
        title: ticket.title,
        message: reply,
      });

      setReply("");
      await loadTicket();
    } catch {
      setError("Failed to send message");
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-6">
        Loading ticket...
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-6">
        Ticket not found
      </div>
    );
  }

  const isClosed = ticket.status === "CLOSED";

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            {ticket.title}
          </h2>
          <p className="text-xs text-slate-500 font-mono">
            Ticket: {ticket.ticket_code}
          </p>
        </div>

        <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
          Status: {ticket.status}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Messages */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-4">
            <h3 className="text-sm font-semibold text-slate-800 mb-2">
              Conversation
            </h3>
            <MessageList messages={ticket.messages} />
          </div>
        </div>

        {/* Reply box */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-4 h-fit">
          <h3 className="text-sm font-semibold text-slate-800 mb-2">
            Add a reply
          </h3>

          {isClosed && (
            <div className="mb-3 text-sm text-gray-500 bg-gray-50 border border-gray-200 rounded-md p-3">
              This ticket is closed and no longer accepts replies.
            </div>
          )}

          <form onSubmit={handleReply} className="space-y-3">
            <textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder={
                isClosed
                  ? "Replies are disabled for closed tickets"
                  : "Type your reply..."
              }
              disabled={isClosed}
              className="w-full min-h-[120px] disabled:bg-gray-100 disabled:cursor-not-allowed"
            />

            <button
              type="submit"
              disabled={sending || isClosed || !reply.trim()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-indigo-600 text-white text-sm font-medium shadow-sm hover:bg-indigo-700 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {sending ? "Sending..." : "Send reply"}
            </button>

            {error && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-md px-2 py-1">
                {error}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default TicketDetailPage;
