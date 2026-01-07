// src/pages/UserTicketsPage.jsx
import { useEffect, useState } from "react";
import { getMyTickets } from "../api/ticketApi";
import TicketList from "../components/tickets/TicketList";

const UserTicketsPage = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await getMyTickets();
        setTickets(data);
      } catch (err) {
        setError("Failed to load tickets");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            My Support Tickets
          </h2>
          <p className="text-sm text-slate-500">
            View, track and respond to your queries.
          </p>
        </div>
        {/* New Ticket button intentionally removed - use floating create widget */}
      </div>

      {loading && (
        <p className="mt-6 text-sm text-slate-500">Loading your tickets...</p>
      )}
      {error && (
        <p className="mt-6 text-sm text-red-600 bg-red-50 border border-red-100 rounded-md px-3 py-2 inline-block">
          {error}
        </p>
      )}
      {!loading && !error && <TicketList tickets={tickets} />}
    </div>
  );
};

export default UserTicketsPage;
