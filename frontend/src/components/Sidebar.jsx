import {
  House,
  CheckCircle2,
  AlertCircle,
  CircleHelp,
  ClipboardList,
  LifeBuoy,
  PanelLeftClose,
  FileText,
} from "lucide-react";

export default function Sidebar({ activePage, setActivePage, analysisData }) {
  const navigation = [
    { label: "Home", id: "home", icon: House },
    { label: "Confirmed Requirements", id: "confirmed", icon: CheckCircle2 },
    { label: "Unclear Requirements", id: "unclear", icon: AlertCircle },
    { label: "Missing Details", id: "missing", icon: CircleHelp },
    { label: "Clarifying Questions", id: "questions", icon: ClipboardList },
    { label: "Project Brief", id: "brief", icon: FileText },
  ];

  return (
    <aside className="w-65 min-h-screen bg-white border-r border-gray-200 flex flex-col px-4 py-6">
      {/* Logo */}

      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold">
          B
        </div>

        <div>
          <h1 className="font-bold text-lg tracking-tight">BriefReady</h1>
          <p className="text-xs text-gray-400">Project intelligence</p>
        </div>
      </div>

      {/* Navigation */}

      <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest px-3 mb-3">
        Workspace
      </p>

      <nav className="space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;

          const isActive = activePage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === "home") {
                  setActivePage("home");
                } else if (analysisData) {
                  setActivePage(item.id);
                }
              }}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-all text-left
                ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700 font-semibold"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`}
            >
              <Icon size={18} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Help section */}

      <div className="mt-auto">


        <div className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-2 text-gray-400 text-xs">
          <PanelLeftClose size={15} />
          BriefReady Workspace
        </div>
      </div>
    </aside>
  );
}
