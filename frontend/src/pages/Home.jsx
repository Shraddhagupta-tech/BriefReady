import {
  Sparkles,
  ArrowRight,
  FileText,
  MessageSquare,
  Layers3,
  ShieldCheck,
} from "lucide-react";

const examples = [
  {
    title: "Website Redesign",
    description: "Vague website redesign request",
    text: "We need to redesign our existing website. Make it modern, professional and visually appealing. It should work well on mobile and desktop. We want something similar to our competitors but with our own identity. We need it launched soon. Please include all necessary pages and make sure it is easy for our team to update.",
  },
  {
    title: "Mobile App MVP",
    description: "Early-stage mobile app idea",
    text: "We want to build a mobile app for our customers where they can create accounts, browse our services, book appointments and receive notifications. The app should be simple and easy to use. We want to launch an MVP first and add more features later.",
  },
  {
    title: "E-commerce Platform",
    description: "Online store project",
    text: "We need an online store to sell our products. Customers should be able to browse products, add items to their cart, pay online and track their orders. We also need an admin panel to manage products and orders. We want a clean design and a smooth checkout experience.",
  },
];

export default function Home({
  clientText,
  setClientText,
  onAnalyze,
  onReset,
  loading,
  error,
}) {
  return (
    <div className="min-h-screen">
      {/* Top Header */}

      <header className="h-18 border-b border-gray-200 bg-white px-10 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-800">Project Workspace</p>
          <p className="text-xs text-gray-400">
            Turn conversations into clear project briefs
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <ShieldCheck size={16} className="text-emerald-500" />
          Evidence-based analysis
        </div>
      </header>

      {/* Hero */}

      <section className="max-w-5xl mx-auto px-8 pt-16 pb-16">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-6">
            <Sparkles size={14} />
            Your AI Project Brief Assistant
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight text-slate-900">
            From client conversations
            <br />
            to <span className="text-indigo-600">project clarity.</span>
          </h1>

          <p className="text-gray-500 mt-5 max-w-xl mx-auto leading-relaxed text-sm">
            Paste your client's message and let BriefReady identify confirmed
            requirements, unclear expectations, missing details, and the right
            questions to ask before starting.
          </p>
        </div>

        {/* Input Card */}

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6">
            <label className="text-sm font-semibold text-gray-700">
              Paste your client message
            </label>
            <p className="text-xs text-gray-400 mt-1 mb-4">
              Email, Slack conversations, meeting notes or project descriptions.
            </p>
            <textarea
              value={clientText}
              onChange={(e) => setClientText(e.target.value)}
              placeholder="Paste client email, Slack thread, or meeting notes here...

For example:

We need a modern website for our business. It should look professional, load fast, and work on all devices. We would like to launch soon. We also need a way to update the content ourselves..."
              className="w-full min-h-57.5 resize-y border border-gray-200 rounded-xl p-5 text-sm leading-7 text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition"
            />
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-gray-400">
                {clientText.length} characters
              </span>

              <button
                onClick={onReset}
                className="text-xs text-gray-400 hover:text-red-500 transition"
              >
                Clear all & Reset
              </button>
            </div>
            {/* Analyze Button */}
            <button
              onClick={onAnalyze}
              disabled={!clientText.trim() || loading}
              className="w-full mt-6 flex items-center justify-center gap-3
  bg-indigo-600 hover:bg-indigo-700
  disabled:bg-gray-300 text-white font-semibold
  text-sm py-4 rounded-xl transition-all"
            >
              <Sparkles size={18} />
              {loading ? "Analyzing your project..." : "Analyze & Build Brief"}

              {!loading && <ArrowRight size={17} />}
            </button>
            {error && (
              <p className="text-sm text-red-500 mt-3 text-center">{error}</p>
            )}
            <p className="text-center text-[11px] text-gray-400 mt-3">
              The analysis preserves the client's original intent without making
              assumptions.
            </p>
          </div>
        </div>

        {/* Quick Fill */}

        <div className="mt-9">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={15} className="text-indigo-500" />
            <h3 className="text-sm font-semibold text-gray-700">
              Try a sample project
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {examples.map((example) => (
              <button
                key={example.title}
                onClick={() => setClientText(example.text)}
                className="text-left bg-white border border-gray-200 rounded-xl p-4 hover:border-indigo-300 hover:shadow-sm transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
                    {example.title === "Website Redesign" ? (
                      <Layers3 size={17} className="text-indigo-600" />
                    ) : example.title === "Mobile App MVP" ? (
                      <MessageSquare size={17} className="text-indigo-600" />
                    ) : (
                      <FileText size={17} className="text-indigo-600" />
                    )}
                  </div>

                  <ArrowRight
                    size={16}
                    className="text-gray-300 group-hover:text-indigo-600 transition"
                  />
                </div>

                <h4 className="text-sm font-semibold text-gray-800">
                  {example.title}
                </h4>

                <p className="text-xs text-gray-400 mt-1">
                  {example.description}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Info */}

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-gray-200 pt-8">
          <div>
            <CheckCircleIcon />
            <h4 className="text-sm font-semibold mt-3">Extract requirements</h4>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              Identify exactly what the client has requested.
            </p>
          </div>

          <div>
            <AlertIcon />
            <h4 className="text-sm font-semibold mt-3">Find project gaps</h4>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              Highlight ambiguous wording and missing decisions.
            </p>
          </div>

          <div>
            <FileText size={20} className="text-indigo-600" />
            <h4 className="text-sm font-semibold mt-3">Build a clear brief</h4>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              Organize the findings into an actionable document.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function CheckCircleIcon() {
  return <ShieldCheck size={20} className="text-emerald-600" />;
}

function AlertIcon() {
  return <Sparkles size={20} className="text-amber-500" />;
}
