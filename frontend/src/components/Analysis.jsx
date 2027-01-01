import {
  CheckCircle2,
  AlertCircle,
  CircleHelp,
  ClipboardList,
  FileText,
  ArrowLeft,
  Quote,
  Sparkles,
  ChevronRight,
  Copy,
  Check,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function Analysis({
  analysisData,
  clientText,
  activePage,
  setActivePage,
}) {
  if (!analysisData) {
    return <div className="p-10">No analysis data available.</div>;
  }

  const sections = [
    {
      id: "confirmed",
      label: "Confirmed Requirements",
      count: analysisData.confirmed_requirements.length,
      icon: CheckCircle2,
      color: "emerald",
    },
    {
      id: "unclear",
      label: "Unclear Requirements",
      count: analysisData.unclear_requirements.length,
      icon: AlertCircle,
      color: "amber",
    },
    {
      id: "missing",
      label: "Missing Details",
      count: analysisData.missing_decisions.length,
      icon: CircleHelp,
      color: "rose",
    },
    {
      id: "questions",
      label: "Clarifying Questions",
      count: analysisData.clarification_questions.length,
      icon: ClipboardList,
      color: "indigo",
    },
    {
      id: "brief",
      label: "Project Brief",
      count: null,
      icon: FileText,
      color: "indigo",
    },
  ];

  const confirmed = analysisData.confirmed_requirements || [];
  const unclear = analysisData.unclear_requirements || [];
  const missing = analysisData.missing_decisions || [];
  const questions = analysisData.clarification_questions || [];
  const brief = analysisData.project_brief;

  const currentSection = activePage === "analysis" ? "confirmed" : activePage;

  const priorityClass = {
    high: "bg-rose-50 text-rose-700",
    medium: "bg-amber-50 text-amber-700",
    low: "bg-gray-100 text-gray-600",
  };
  const [copied, setCopied] = useState(false);

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };
  useEffect(() => {
    if (!copied) return;

    const timer = setTimeout(() => {
      setCopied(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [copied]);
  const CopyButton = ({ text }) => (
    <button
      onClick={() => handleCopy(text)}
      className="mt-6 flex items-center gap-2 px-5  bg-indigo-600 text-white py-3 rounded-lg text-sm font-semibold hover:bg-indigo-700"
    >
      <Copy size={14} />
      Copy
    </button>
  );
  return (
    <div className="min-h-screen">
      {/* Header */}

      <header className="h-18 bg-white border-b border-gray-200 px-8 flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-sm">Analysis Workspace</h2>
          <p className="text-xs text-gray-400">
            Project requirements and evidence
          </p>
        </div>

        <button
          onClick={() => setActivePage("home")}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to Home
        </button>
      </header>

      <div className="p-8 max-w-6xl mx-auto">
        {/* Page Heading */}

        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs text-indigo-600 font-semibold mb-3">
            <Sparkles size={15} />
            AI PROJECT ANALYSIS
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            {brief.project_title}
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Review extracted requirements, identify gaps, and prepare your
            project brief.
          </p>
        </div>

        {/* Summary Cards */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Confirmed",
              value: confirmed.length,
              color: "text-emerald-600",
              bg: "bg-emerald-50",
            },
            {
              label: "Unclear",
              value: unclear.length,
              color: "text-amber-600",
              bg: "bg-amber-50",
            },
            {
              label: "Missing",
              value: missing.length,
              color: "text-rose-600",
              bg: "bg-rose-50",
            },
            {
              label: "Questions",
              value: questions.length,
              color: "text-indigo-600",
              bg: "bg-indigo-50",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-white border border-gray-200 rounded-xl p-5"
            >
              <div className={`text-2xl font-bold ${item.color}`}>
                {item.value}
              </div>
              <p className="text-xs text-gray-500 mt-1">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Analysis Navigation */}

        <div className="flex gap-2 overflow-x-auto border-b border-gray-200 mb-8">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = currentSection === section.id;

            return (
              <button
                key={section.id}
                onClick={() => setActivePage(section.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm whitespace-nowrap border-b-2 transition ${
                  isActive
                    ? "border-indigo-600 text-indigo-700 font-semibold"
                    : "border-transparent text-gray-500 hover:text-gray-900"
                }`}
              >
                <Icon size={16} />
                {section.label}

                {section.count !== null && (
                  <span className="text-xs bg-gray-100 rounded-full px-2 py-0.5">
                    {section.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Confirmed Requirements */}

        {currentSection === "confirmed" && (
          <div>
            <h2 className="text-lg font-semibold mb-2">
              Confirmed Requirements
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Requirements explicitly mentioned by the client.
            </p>
            <div className="space-y-4">
              {confirmed.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:border-emerald-300 transition"
                >
                  <div className="flex justify-between gap-3 mb-3">
                    <span className="text-xs font-mono text-gray-400">
                      {item.id}
                    </span>
                    <span className="text-xs px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">
                      Confirmed
                    </span>
                  </div>

                  <h3 className="font-semibold text-gray-800 text-sm">
                    {item.requirement}
                  </h3>

                  <p className="text-xs text-gray-400 mt-2">{item.category}</p>

                  <div className="mt-4 bg-gray-50 rounded-lg p-3 flex gap-2">
                    <Quote size={15} className="text-emerald-600 shrink-0" />
                    <p className="text-xs text-gray-600">"{item.evidence}"</p>
                  </div>
                </div>
              ))}
            </div>{" "}
            <CopyButton
              text={confirmed
                .map(
                  (item) =>
                    `${item.id}. ${item.requirement}\nCategory: ${item.category}\nEvidence: "${item.evidence}"`,
                )
                .join("\n\n")}
            />
          </div>
        )}

        {/* Unclear Requirements */}

        {currentSection === "unclear" && (
          <div>
            <h2 className="text-lg font-semibold mb-2">Unclear Requirements</h2>
            <p className="text-sm text-gray-500 mb-6">
              Client statements that require further definition.
            </p>
            <div className="space-y-4">
              {unclear.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-amber-200 rounded-xl p-5"
                >
                  <div className="flex justify-between mb-3">
                    <span className="text-xs font-mono text-gray-400">
                      {item.id}
                    </span>
                    <span className="text-xs bg-amber-50 text-amber-700 px-3 py-1 rounded-full">
                      Needs clarification
                    </span>
                  </div>

                  <h3 className="font-semibold text-sm">"{item.wording}"</h3>

                  <div className="mt-4 bg-amber-50 p-4 rounded-lg">
                    <p className="text-xs font-semibold text-amber-800 mb-1">
                      Why is this unclear?
                    </p>
                    <p className="text-sm text-amber-900">{item.explanation}</p>
                  </div>

                  <p className="text-xs text-gray-400 mt-3">
                    Source: "{item.evidence}"
                  </p>
                </div>
              ))}
            </div>{" "}
            <CopyButton
              text={unclear
                .map(
                  (item) =>
                    `${item.id}. ${item.wording}\nExplanation: ${item.explanation}\nEvidence: "${item.evidence}"`,
                )
                .join("\n\n")}
            />
          </div>
        )}

        {/* Missing Decisions */}

        {currentSection === "missing" && (
          <div>
            <h2 className="text-lg font-semibold mb-2">
              Missing Project Details
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Important decisions not addressed in the client request.
            </p>
            <div className="space-y-4">
              {missing.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200 rounded-xl p-5 flex justify-between items-start gap-4"
                >
                  <div>
                    <p className="text-xs font-mono text-gray-400 mb-2">
                      {item.id}
                    </p>

                    <h3 className="font-semibold text-sm">{item.topic}</h3>

                    <p className="text-sm text-gray-500 mt-2">{item.reason}</p>
                  </div>

                  <span
                    className={`text-xs px-3 py-1 rounded-full shrink-0 ${priorityClass[item.importance] || priorityClass.low}`}
                  >
                    {item.importance}
                  </span>
                </div>
              ))}
            </div>{" "}
            <CopyButton
              text={missing
                .map(
                  (item) =>
                    `${item.id}. ${item.topic}\nPriority: ${item.importance}\nReason: ${item.reason}`,
                )
                .join("\n\n")}
            />
          </div>
        )}

        {/* Clarification Questions */}

        {currentSection === "questions" && (
          <div>
            <h2 className="text-lg font-semibold mb-2">Clarifying Questions</h2>
            <p className="text-sm text-gray-500 mb-6">
              Questions to send to your client before project execution.
            </p>

            <div className="space-y-4">
              {questions.map((item, index) => (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200 rounded-xl p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-gray-400">
                      QUESTION {index + 1}
                    </span>

                    <span
                      className={`text-xs px-3 py-1 rounded-full ${priorityClass[item.priority] || priorityClass.low}`}
                    >
                      {item.priority} priority
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-gray-800">
                    {item.question}
                  </p>

                  <p className="text-xs text-gray-400 mt-3">{item.reason}</p>

                  <p className="text-xs text-indigo-600 mt-2">
                    Related item: {item.related_item_id}
                  </p>
                </div>
              ))}
            </div>
            <CopyButton
              text={questions
                .map(
                  (item, index) =>
                    `${index + 1}. ${item.question}\nPriority: ${item.priority}\nReason: ${item.reason}`,
                )
                .join("\n\n")}
            />
          </div>
        )}

        {/* Project Brief */}

        {currentSection === "brief" && (
          <div className="bg-white border border-gray-200 rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-6">{brief.project_title}</h2>

            <section className="mb-8">
              <h3 className="font-semibold mb-3">Project Summary</h3>
              <p className="text-sm text-gray-600 leading-7">
                {brief.project_summary}
              </p>
            </section>

            <section className="mb-8">
              <h3 className="font-semibold mb-3">Project Objectives</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
                {brief.objectives.map((objective, i) => (
                  <li key={i}>{objective}</li>
                ))}
              </ul>
            </section>

            <section className="mb-8">
              <h3 className="font-semibold mb-3">Deliverables</h3>

              <div className="space-y-3">
                {brief.deliverables.map((item) => (
                  <div
                    key={item.id}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <h4 className="font-semibold text-sm">{item.name}</h4>
                    <p className="text-sm text-gray-500 mt-1">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-8">
              <h3 className="font-semibold mb-3">Responsibilities</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
                {brief.responsibilities.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="font-semibold mb-3">Definition of Done</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
                {brief.definition_of_done.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>
          </div>
        )}
      </div>
      {copied && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
          <div className="flex items-center gap-2 bg-gray-900 text-white px-5 py-3 rounded-xl shadow-xl text-sm animate-in fade-in slide-in-from-bottom-2 duration-200">
            <Check size={16} className="text-emerald-400" />
            Copied successfully!
          </div>
        </div>
      )}
    </div>
  );
}
