import React, { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  FileSearch,
  FolderOpen,
  Gavel,
  LayoutGrid,
  Menu,
  RotateCcw,
  Users,
  X
} from 'lucide-react';
import { NavTabId } from '../types/game';
import { EVIDENCE_LIST } from '../data/evidence';
import { FORENSIC_REQUESTS } from '../data/forensics';

interface NavigationShellProps {
  activeTab: NavTabId;
  discoveredCount: number;
  forensicCount: number;
  contradictionCount: number;
  isSolved: boolean;
  onSelectTab: (tab: NavTabId) => void;
  onReturnTitle: () => void;
  onRestartCase: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: NavTabId; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'case_files', label: 'Case Files', icon: FolderOpen },
  { id: 'crime_scene', label: 'Crime Scene', icon: FileSearch },
  { id: 'suspects', label: 'Suspects', icon: Users },
  { id: 'evidence_room', label: 'Evidence Room', icon: Briefcase },
  { id: 'timeline', label: 'Timeline', icon: Clock },
  { id: 'deduction_board', label: 'Deduction Board', icon: LayoutGrid },
  { id: 'final_accusation', label: 'Final Accusation', icon: Gavel }
];

export const NavigationShell: React.FC<NavigationShellProps> = ({
  activeTab,
  discoveredCount,
  forensicCount,
  contradictionCount,
  isSolved,
  onSelectTab,
  onReturnTitle,
  onRestartCase,
  children
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [confirmRestart, setConfirmRestart] = useState(false);

  const activeItem = NAV_ITEMS.find((n) => n.id === activeTab) ?? NAV_ITEMS[0];

  const handleNav = (id: NavTabId) => {
    onSelectTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0d0e11] text-[#e7e2d8] flex flex-col lg:flex-row">
      {/* Desktop Left Dossier Rail */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 flex-col justify-between bg-[#121419] border-r border-[rgba(231,226,216,0.1)] p-5 sticky top-0 h-screen">
        <div className="space-y-8">
          <div className="space-y-1 pb-4 border-b border-[rgba(231,226,216,0.1)]">
            <button
              onClick={onReturnTitle}
              className="text-left group cursor-pointer focus:outline-none"
            >
              <div className="font-display text-2xl font-semibold text-[#f5efe6] group-hover:text-[#c49a52] transition-colors">
                The Last Alibi
              </div>
              <div className="text-xs text-[#8f877c] font-mono-tabular">
                Blackwood Manor · Nov 17
              </div>
            </button>
          </div>

          <nav aria-label="Investigation sections" className="space-y-1">
            {NAV_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#8b2635]/25 text-[#f5efe6] border border-[#8b2635]/60 font-medium'
                      : 'text-[#aba396] hover:text-[#f5efe6] hover:bg-[#1a1d24] border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#c49a52]' : 'text-[#7c756b]'}`} />
                  <span className="truncate">{item.label}</span>
                  <span className="ml-auto font-mono-tabular text-[11px] text-[#6d665d]">
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-4 pt-4 border-t border-[rgba(231,226,216,0.1)] text-xs">
          <div className="space-y-1.5 text-[#9d9589] font-mono-tabular">
            <div className="flex justify-between">
              <span>Exhibits Logged</span>
              <span className="text-[#e7e2d8]">
                {discoveredCount}/{EVIDENCE_LIST.length}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Forensic Reports</span>
              <span className="text-[#e7e2d8]">
                {forensicCount}/{FORENSIC_REQUESTS.length}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Contradictions</span>
              <span className="text-[#e7e2d8]">{contradictionCount}</span>
            </div>
          </div>

          {isSolved && (
            <div className="flex items-center gap-2 text-xs text-[#8ec9a9] font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Indictment Accepted</span>
            </div>
          )}

          {!confirmRestart ? (
            <button
              onClick={() => setConfirmRestart(true)}
              className="w-full py-2 px-3 rounded border border-[rgba(231,226,216,0.14)] text-[#a89f93] hover:text-[#f5efe6] hover:border-[rgba(231,226,216,0.3)] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restart Investigation</span>
            </button>
          ) : (
            <div className="p-2.5 rounded bg-[#1b1517] border border-[#8b2635]/60 space-y-2">
              <p className="text-[11px] text-[#e7d6d8]">Erase current progress and restart?</p>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setConfirmRestart(false);
                    onRestartCase();
                  }}
                  className="flex-1 py-1.5 bg-[#8b2635] hover:bg-[#a12d3e] text-[#f5efe6] rounded text-xs cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setConfirmRestart(false)}
                  className="flex-1 py-1.5 bg-[#242832] text-[#d5cec2] rounded text-xs cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar (3 zones: title / progress / menu or quick briefing) */}
        <header className="sticky top-0 z-30 bg-[#0d0e11]/95 backdrop-blur border-b border-[rgba(231,226,216,0.1)] px-5 lg:px-8 py-3.5 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded border border-[rgba(231,226,216,0.15)] text-[#e7e2d8] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <h1 className="font-display text-2xl font-semibold text-[#f5efe6] truncate">
              {activeItem.label}
            </h1>
          </div>

          <div className="hidden md:flex items-center gap-3 text-xs text-[#9e968a] font-mono-tabular whitespace-nowrap shrink-0">
            <span>Case BM-1117</span>
            <span aria-hidden="true">·</span>
            <span>Evidence {discoveredCount}/{EVIDENCE_LIST.length}</span>
            <span aria-hidden="true">·</span>
            <span>Forensics {forensicCount}/{FORENSIC_REQUESTS.length}</span>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <button
              onClick={() => onSelectTab('final_accusation')}
              className="px-4 py-2 rounded bg-[#8b2635] hover:bg-[#9f2d3e] text-[#f5efe6] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isSolved ? 'View Verdict' : 'Submit Indictment'}
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#121419] border-b border-[rgba(231,226,216,0.12)] px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm cursor-pointer ${
                    isActive ? 'bg-[#8b2635]/25 text-[#f5efe6]' : 'text-[#aba396]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            {!confirmRestart ? (
              <button
                onClick={() => setConfirmRestart(true)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm text-[#c49a52] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Restart Investigation</span>
              </button>
            ) : (
              <div className="p-2.5 rounded bg-[#1b1517] border border-[#8b2635]/60 space-y-2 mt-1">
                <p className="text-[11px] text-[#e7d6d8]">Erase current progress and restart?</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setConfirmRestart(false);
                      setMobileMenuOpen(false);
                      onRestartCase();
                    }}
                    className="flex-1 py-1.5 bg-[#8b2635] hover:bg-[#a12d3e] text-[#f5efe6] rounded text-xs cursor-pointer"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={() => setConfirmRestart(false)}
                    className="flex-1 py-1.5 bg-[#242832] text-[#d5cec2] rounded text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Active View Content */}
        <main className="flex-1 p-5 lg:p-8 max-w-[1380px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
};
