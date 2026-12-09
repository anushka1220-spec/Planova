import { useMemo } from 'react';

const SECTION_CONFIG = [
  {
    key: 'Budget Allocation',
    title: 'Budget Allocation',
    badge: '01',
    accentBorder: 'hover:border-blue-500/40',
    badgeStyle: 'bg-blue-500/15 border-blue-500/30 text-blue-400',
    dotStyle: 'bg-blue-400',
  },
  {
    key: 'Resource Requirements',
    title: 'Resource Requirements',
    badge: '02',
    accentBorder: 'hover:border-indigo-500/40',
    badgeStyle: 'bg-indigo-500/15 border-indigo-500/30 text-indigo-400',
    dotStyle: 'bg-indigo-400',
  },
  {
    key: 'Execution Checklist',
    title: 'Execution Checklist',
    badge: '03',
    accentBorder: 'hover:border-purple-500/40',
    badgeStyle: 'bg-purple-500/15 border-purple-500/30 text-purple-400',
    dotStyle: 'bg-purple-400',
  },
  {
    key: 'Event Day Operations',
    title: 'Event Day Operations',
    badge: '04',
    accentBorder: 'hover:border-cyan-500/40',
    badgeStyle: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-400',
    dotStyle: 'bg-cyan-400',
  },
];

function cleanLine(line) {
  return line
    .replace(/^[-*•]\s+/, '')
    .replace(/^\d+\.\s+/, '')
    .replace(/\*\*/g, '')
    .replace(/__/g, '')
    .trim();
}

function parseExecutionText(text) {
  if (!text || typeof text !== 'string') return [];

  const headingPattern =
    /^(?:#{1,6}\s*|\*{1,2})?(?:\d+\.\s*)?(Budget Allocation|Resource Requirements|Execution Checklist|Event Day Operations)(?:\*{1,2})?:?\s*(.*)$/i;

  const buckets = {
    'Budget Allocation': [],
    'Resource Requirements': [],
    'Execution Checklist': [],
    'Event Day Operations': [],
  };

  let currentSection = null;
  const lines = text.split(/\r?\n/);

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;

    const match = trimmed.match(headingPattern);
    if (match) {
      const matchedTitle = SECTION_CONFIG.find(
        (s) => s.key.toLowerCase() === match[1].toLowerCase()
      )?.key;

      if (matchedTitle) {
        currentSection = matchedTitle;
        const inlineRest = cleanLine(match[2] || '');
        if (inlineRest) {
          buckets[currentSection].push(inlineRest);
        }
        continue;
      }
    }

    if (currentSection) {
      const cleaned = cleanLine(trimmed);
      if (cleaned) {
        buckets[currentSection].push(cleaned);
      }
    }
  }

  return SECTION_CONFIG.map((section) => ({
    ...section,
    items: buckets[section.key],
  })).filter((section) => section.items.length > 0);
}

export default function ExecutionHubCard({ generatedText }) {
  const sections = useMemo(
    () => parseExecutionText(generatedText),
    [generatedText]
  );

  if (!generatedText) return null;

  return (
    <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-6">
      {/* Gemini-Inspired Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/25">
            <span className="text-white text-sm font-bold">✦</span>
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight bg-gradient-to-r from-blue-300 via-indigo-200 to-purple-300 bg-clip-text text-transparent">
              Execution Hub
            </h2>
            <p className="text-xs text-slate-400">
              Budget allocation, logistics & on-site run-of-show
            </p>
          </div>
        </div>

        <span className="self-start sm:self-auto inline-flex items-center gap-2 text-xs font-medium px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-indigo-300">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
          Planova AI
        </span>
      </div>

      {/* Structured 2-Column Responsive Card Grid */}
      {sections.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {sections.map((section) => (
            <div
              key={section.key}
              className={`group relative bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 ${section.accentBorder} rounded-2xl p-5 sm:p-6 shadow-2xl transition-all duration-200 flex flex-col`}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl border text-xs font-bold ${section.badgeStyle}`}
                  >
                    {section.badge}
                  </span>
                  <h3 className="text-base sm:text-lg font-semibold text-slate-100 tracking-tight">
                    {section.title}
                  </h3>
                </div>
                <span className="text-xs text-slate-500 font-medium">
                  {section.items.length}{' '}
                  {section.items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              {/* Card Body Items */}
              <ul className="space-y-2.5 flex-1">
                {section.items.map((item, index) => {
                  const colonIndex = item.indexOf(':');
                  const hasLabel =
                    colonIndex > 0 && colonIndex < 32 && colonIndex < item.length - 1;

                  return (
                    <li
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800/70 text-sm text-slate-300 leading-relaxed"
                    >
                      <span
                        className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${section.dotStyle}`}
                      />
                      {hasLabel ? (
                        <span>
                          <strong className="font-semibold text-slate-100">
                            {item.slice(0, colonIndex + 1)}
                          </strong>
                          {item.slice(colonIndex + 1)}
                        </span>
                      ) : (
                        <span>{item}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        /* Fallback Card if headings differ unexpectedly */
        <div className="bg-slate-900/85 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-2xl">
          <div className="whitespace-pre-wrap text-sm sm:text-base text-slate-300 leading-relaxed">
            {generatedText}
          </div>
        </div>
      )}
    </section>
  );
}