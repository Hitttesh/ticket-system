// src/components/tickets/MessageList.jsx
const MessageList = ({ messages }) => {
  if (!messages?.length)
    return <p className="text-sm text-slate-500">No messages yet.</p>;

  const sorted = messages
    .slice()
    .sort(
      (a, b) =>
        new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    );

  return (
    <div className="mt-4 space-y-3">
      {sorted.map((m, index) => {
        const isFirst = index === 0;
        return (
          <div
            key={m.id}
            className={`rounded-xl px-4 py-3 border ${
              isFirst
                ? "border-sky-200 bg-sky-50"
                : "border-slate-200 bg-white"
            } shadow-sm`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-slate-500">
                Message #{index + 1}
              </span>
              <span className="text-[11px] text-slate-400">
                {new Date(m.created_at).toLocaleString()}
              </span>
            </div>
            <div className="text-sm text-slate-800 whitespace-pre-wrap">
              {m.message}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MessageList;
