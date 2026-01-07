import { useState } from "react";
import { MessageCircle, MoreVertical } from "lucide-react";
import { createTicket } from "../api/ticketApi";
import { chatbotData } from "../utils/chatbotData";

const ChatTicketWidget = () => {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);

  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello 👋 How can I help you today?" },
  ]);

  const [categories] = useState(chatbotData);
  const [activeCategory, setActiveCategory] = useState(null);
  const [questions, setQuestions] = useState([]);

  const [showMenu, setShowMenu] = useState(false);

  const [showTicketForm, setShowTicketForm] = useState(false);
  const [minimizeTicketForm, setMinimizeTicketForm] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  /* ---------------- OPEN / CLOSE ---------------- */
  const toggleOpen = () => {
    setOpen(true);
    setMinimized(false);
  };

  const minimizeChat = () => setMinimized(true);

  const resetChat = () => {
    setMessages([{ sender: "bot", text: "Hello 👋 How can I help you today?" }]);
    setActiveCategory(null);
    setQuestions([]);
    setShowTicketForm(false);
    setMinimizeTicketForm(false);
    setShowMenu(false);
    setTitle("");
    setDescription("");
  };

  const closeChatConfirmed = () => {
    setOpen(false);
    setMinimized(false);
    setShowCloseConfirm(false);
    resetChat();
  };

  /* ---------------- SELECT CATEGORY ---------------- */
  const selectCategory = (cat) => {
    setActiveCategory(cat);
    setQuestions(cat.questions);

    setMessages((m) => [
      ...m,
      { sender: "user", text: cat.title },
      { sender: "bot", text: "Here are some common questions:" },
    ]);

    setShowMenu(false);
  };

  /* ---------------- SELECT QUESTION ---------------- */
  const selectQuestion = (q) => {
    setMessages((m) => [
      ...m,
      { sender: "user", text: q.question },
      { sender: "bot", text: q.answer },
    ]);

    // remove asked question
    setQuestions((prev) => prev.filter((item) => item.id !== q.id));
  };

  /* ---------------- CREATE TICKET ---------------- */
  const submitTicket = async () => {
    if (!title.trim() || !description.trim()) return;

    try {
      setLoading(true);

      const ticket = await createTicket({
        title: title.trim(),
        message: description.trim(),
      });

      setMessages((m) => [
        ...m,
        {
          sender: "bot",
          text: `✅ Ticket created successfully. Your ticket ID is ${ticket.ticket_code}.`,
        },
      ]);

      setShowTicketForm(false);
      setMinimizeTicketForm(false);
      setTitle("");
      setDescription("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed right-6 bottom-6 z-50">
      {/* CHAT PANEL */}
      {open && !minimized && (
        <div
          className="fixed right-6 top-20 bottom-6 w-[380px] bg-white rounded-3xl shadow-2xl border flex flex-col overflow-hidden"
          onClick={() => {
            // ✅ clicking anywhere closes category menu
            if (showMenu) setShowMenu(false);
          }}
        >
          {/* HEADER */}
          <div className="p-4 flex justify-between items-center border-b">
            <div className="font-semibold">Support Assistant</div>
            <div className="flex gap-2">
              <button onClick={minimizeChat}>—</button>
              <button onClick={() => setShowCloseConfirm(true)}>✕</button>
            </div>
          </div>

          {/* MESSAGES */}
          <div className="flex-1 px-4 py-3 space-y-3 overflow-y-auto text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`px-4 py-3 rounded-2xl max-w-[85%] ${
                  m.sender === "bot"
                    ? "bg-slate-100"
                    : "bg-indigo-600 text-white ml-auto"
                }`}
              >
                {m.text}
              </div>
            ))}

            {/* QUESTIONS */}
            {activeCategory &&
              questions.map((q) => (
                <button
                  key={q.id}
                  onClick={() => selectQuestion(q)}
                  className="w-full text-left border rounded-xl px-4 py-2 text-sm hover:bg-slate-50"
                >
                  {q.question}
                </button>
              ))}
          </div>

          {/* BOTTOM BAR */}
          <div className="relative border-t p-3 flex items-center justify-between bg-white rounded-b-3xl">
            {/* 3 DOT MENU */}
            <button
              onClick={(e) => {
                e.stopPropagation(); // ❌ prevent auto close
                setShowMenu((s) => !s);
              }}
              className="p-2 rounded hover:bg-slate-100"
            >
              <MoreVertical size={20} />
            </button>

            {/* CONTACT SUPPORT */}
            <span
              onClick={() => {
                setShowTicketForm(true);
                setMinimizeTicketForm(false);
              }}
              className="text-sm font-medium text-indigo-600 cursor-pointer hover:underline"
            >
              Create Ticket
            </span>

            {/* CATEGORY MENU */}
            {showMenu && (
              <div
                className="absolute bottom-14 left-3 w-64 bg-white border rounded-xl shadow-xl z-50"
                onClick={(e) => e.stopPropagation()} // ❌ keep menu open
              >
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => selectCategory(c)}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm"
                  >
                    {c.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* TICKET FORM */}
          {showTicketForm && !minimizeTicketForm && (
            <div className="border-t bg-slate-50 rounded-b-3xl">
              <div className="flex justify-between px-4 py-2 border-b bg-white">
                <span className="text-sm font-medium">
                  Create Support Ticket
                </span>
                <button onClick={() => setMinimizeTicketForm(true)}>—</button>
              </div>

              <div className="p-4">
                <input
                  className="w-full border rounded px-3 py-2 mb-2"
                  placeholder="Ticket title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <textarea
                  className="w-full border rounded px-3 py-2 mb-2 h-16"
                  placeholder="Describe your issue"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
                <button
                  onClick={submitTicket}
                  disabled={loading}
                  className="w-full bg-indigo-600 text-white py-2 rounded"
                >
                  {loading ? "Creating..." : "Create Ticket"}
                </button>
              </div>
            </div>
          )}

          {/* CLOSE CONFIRM */}
          {showCloseConfirm && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="bg-white p-5 rounded-xl">
                <p className="mb-3 text-sm">
                  Do you really want to close the chat?
                </p>
                <button
                  onClick={closeChatConfirmed}
                  className="w-full bg-red-600 text-white py-2 rounded"
                >
                  Close chat
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* FLOATING ICON */}
      {(!open || minimized) && (
        <button
          onClick={toggleOpen}
          className="h-14 w-14 rounded-full bg-indigo-600 text-white shadow-xl flex items-center justify-center"
        >
          <MessageCircle size={26} />
        </button>
      )}
    </div>
  );
};

export default ChatTicketWidget;
