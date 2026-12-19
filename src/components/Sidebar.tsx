import React from 'react';
import {
  LayoutDashboard,
  Workflow,
  CalendarDays,
  FolderOpen,
  Settings,
  Zap,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { ActiveNav, AgentDefinition } from '../types';
import { AgentAvatar } from './AgentAvatar';

interface SidebarProps {
  activeNav: ActiveNav;
  onSelectNav: (nav: ActiveNav) => void;
  agents: AgentDefinition[];
  selectedAgentId: string;
  onSelectAgent: (agentId: string) => void;
  apiBudgetPct: number;
  tokensUsed: number;
  publishedToday: number;
  dailyGoal: number;
  isPipelineRunning: boolean;
}

const NAV_ITEMS: { id: ActiveNav; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', shortLabel: 'Tổng quan', icon: LayoutDashboard },
  { id: 'factory', label: 'Nhà Máy Content', shortLabel: 'Nhà máy', icon: Workflow },
  { id: 'calendar', label: 'Lịch Đăng', shortLabel: 'Lịch đăng', icon: CalendarDays },
  { id: 'library', label: 'Thư Viện Content', shortLabel: 'Thư viện', icon: FolderOpen },
  { id: 'settings', label: 'Cài Đặt', shortLabel: 'Cài đặt', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeNav,
  onSelectNav,
  agents,
  selectedAgentId,
  onSelectAgent,
  apiBudgetPct,
  tokensUsed,
  publishedToday,
  dailyGoal,
  isPipelineRunning,
}) => {
  return (
    <>
      {/* Desktop Left Sidebar (280px Navy #0F172A) */}
      <aside className="hidden lg:flex lg:flex-col w-[280px] shrink-0 bg-[#0F172A] text-slate-100 border-r border-slate-800/80 h-screen sticky top-0 select-none">
        {/* Brand Logo Header */}
        <div className="px-5 pt-5 pb-4 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-ping-gradient flex items-center justify-center shadow-sm shrink-0">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <div className="min-w-0">
              <div className="text-[17px] font-extrabold tracking-tight text-white leading-tight truncate">
                Ping24h Media
              </div>
              <div className="text-[12px] text-slate-400 truncate">
                Bạn Ngủ - Content Vẫn Chạy
              </div>
            </div>
          </div>
        </div>

        {/* Primary Menu */}
        <nav className="px-3 py-3 space-y-1 border-b border-slate-800/80" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                title={item.label}
                onClick={() => onSelectNav(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-ping-gradient text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* 10 Agents Vertical Roster */}
        <div className="flex-1 overflow-y-auto px-3 py-3">
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-[12px] font-semibold text-slate-400">
              Đội ngũ {agents.length} Agent AI
            </span>
            <span className="text-[11px] text-emerald-400 font-mono-tabular">
              {isPipelineRunning ? 'Đang vận hành' : `${agents.length}/${agents.length} Sẵn sàng`}
            </span>
          </div>

          <div className="space-y-1">
            {agents.map((agent) => {
              const isSelected = activeNav === 'factory' && selectedAgentId === agent.id;
              return (
                <button
                  key={agent.id}
                  type="button"
                  title={`${agent.handle} - ${agent.name}: ${agent.role}`}
                  onClick={() => {
                    onSelectAgent(agent.id);
                    onSelectNav('factory');
                  }}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition-colors ${
                    isSelected
                      ? 'bg-slate-800 text-white ring-1 ring-orange-500/50'
                      : 'hover:bg-slate-800/60 text-slate-300'
                  }`}
                >
                  <div className="relative">
                    <AgentAvatar
                      number={agent.number}
                      accentColor={agent.accentColor}
                      size={32}
                      isRunning={agent.status === 'running'}
                    />
                    <span
                      className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#0F172A] ${
                        agent.status === 'needs_review' || agent.status === 'error'
                          ? 'bg-red-500'
                          : agent.status === 'running'
                          ? 'bg-amber-400'
                          : 'bg-emerald-500'
                      }`}
                      title={
                        agent.status === 'needs_review'
                          ? 'Cần bạn duyệt'
                          : agent.status === 'running'
                          ? 'Đang xử lý'
                          : 'Online'
                      }
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[13px] font-semibold text-slate-100 truncate">
                        {agent.number}. {agent.name}
                      </span>
                      <span className="text-[11px] font-mono-tabular text-slate-400 shrink-0">
                        {agent.tasksDone}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] text-slate-400 truncate">
                        {agent.handle} · {agent.role}
                      </span>
                      {agent.status === 'running' && (
                        <Loader2 className="w-3 h-3 text-orange-400 animate-spin shrink-0" />
                      )}
                      {agent.status === 'done' && (
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                      )}
                      {agent.status === 'needs_review' && (
                        <AlertCircle className="w-3 h-3 text-red-400 shrink-0" />
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom API Budget & Daily Published Counter */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-950/40 space-y-3">
          <div>
            <div className="flex items-center justify-between text-[12px] mb-1.5">
              <span className="text-slate-400 font-medium">Ngân sách API tháng</span>
              <span className="font-mono-tabular font-semibold text-slate-200">
                {apiBudgetPct}%
              </span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-ping-gradient rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, apiBudgetPct)}%` }}
              />
            </div>
            <div className="text-[11px] text-slate-500 mt-1 font-mono-tabular">
              {tokensUsed.toLocaleString('vi-VN')} tokens đã dùng
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[12px]">
            <span className="text-slate-400">Bài đã đăng hôm nay</span>
            <span className="font-mono-tabular font-bold text-emerald-400">
              {publishedToday} / {dailyGoal} bài
            </span>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Tab Bar (<= 15% height, large 1-hand touch targets) */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0F172A]/95 backdrop-blur-md border-t border-slate-800 px-2 py-1.5"
        aria-label="Điều hướng di động"
      >
        <div className="grid grid-cols-5 gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectNav(item.id)}
                className={`flex flex-col items-center justify-center min-h-[46px] rounded-xl text-[11px] font-medium transition-colors ${
                  active ? 'bg-ping-gradient text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span className="truncate max-w-[64px]">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
