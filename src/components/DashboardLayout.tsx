import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  BookOpen,
  CalendarDays,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  ExternalLink,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  PackageCheck,
  Plus,
  Settings,
  ShieldAlert,
  Users,
  X,
} from 'lucide-react';
import { useDemo } from '../context/DemoContext';

interface DashboardLayoutProps {
  mode: 'staff' | 'manager';
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  mode,
  title,
  subtitle,
  children,
}) => {
  const { state, activeUser, storageAvailable, switchDemoRole } = useDemo();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  interface NavItem {
    to: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    end?: boolean;
    badge?: number;
  }

  const operationsLinks: NavItem[] = [
    { to: '/manager-demo', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/manager-demo/enquiries', label: 'Enquiries', icon: ClipboardList },
    { to: '/manager-demo/quotations', label: 'Quotations', icon: FileText },
    { to: '/manager-demo/orders', label: 'Orders & Prep', icon: PackageCheck },
    { to: '/manager-demo/calendar', label: 'Calendar', icon: CalendarDays },
  ];

  const managementLinks: NavItem[] = [
    { to: '/manager-demo/customers', label: 'Customers', icon: Users },
    { to: '/manager-demo/follow-ups', label: 'Follow-ups', icon: CheckSquare },
    { to: '/manager-demo/analytics', label: 'Analytics', icon: BarChart3 },
    {
      to: '/manager-demo/notifications',
      label: 'Notifications',
      icon: Bell,
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
    { to: '/manager-demo/settings', label: 'Demo Settings', icon: Settings },
  ];

  const handleSignOut = () => {
    switchDemoRole('public');
    navigate('/');
  };

  const handleRoleSwitch = (nextRole: 'staff' | 'manager') => {
    switchDemoRole(nextRole);
    navigate(nextRole === 'manager' ? '/manager-demo' : '/staff-demo');
  };

  const renderManagerLink = (item: NavItem) => {
    const Icon = item.icon;
    return (
      <NavLink
        key={item.to}
        to={item.to}
        end={item.end}
        title={collapsed ? item.label : undefined}
        className={({ isActive }) =>
          `flex items-center ${
            collapsed ? 'justify-center px-2' : 'justify-between px-3'
          } gap-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors ${
            isActive
              ? 'bg-[#075346] text-[#FCF8F1] font-semibold shadow-xs'
              : 'text-[#66736E] hover:bg-[#F7F8F6] hover:text-[#202D27]'
          }`
        }
      >
        {({ isActive }) => (
          <>
            <span className="flex items-center gap-2.5 min-w-0">
              <Icon
                className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#EFC4A2]' : 'text-[#075346]'}`}
              />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </span>
            {!collapsed && item.badge !== undefined && (
              <span
                className={`text-[11px] font-mono tabular-nums font-semibold px-1.5 py-0.5 rounded ${
                  isActive ? 'bg-[#EFC4A2] text-[#033E35]' : 'bg-[#075346]/10 text-[#075346]'
                }`}
              >
                {item.badge}
              </span>
            )}
          </>
        )}
      </NavLink>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F6] text-[#202D27]">
      {/* Top Disclosure Bar */}
      <div className="no-print bg-[#033E35] text-[#FCF8F1] text-xs px-4 sm:px-6 py-2 border-b border-white/10">
        <div className="max-w-[1640px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-[#FCF8F1]/80">
            <span className="font-semibold text-white">
              Demo Environment — Sample Data Only
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Browser local role switching is for demonstration preview only, not production security
            </span>
            {!storageAvailable && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#EFC4A2]">
                  Browser storage unavailable; changes apply to current session only
                </span>
              </>
            )}
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-[#FCF8F1]/65 hidden sm:inline">Switch Role:</span>
            <div className="inline-flex items-center bg-black/25 rounded-lg p-0.5 border border-white/15">
              <button
                type="button"
                onClick={() => handleRoleSwitch('staff')}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  state.activeRole === 'staff'
                    ? 'bg-[#EFC4A2] text-[#033E35]'
                    : 'text-[#FCF8F1]/80 hover:text-white'
                }`}
              >
                Staff Demo
              </button>
              <button
                type="button"
                onClick={() => handleRoleSwitch('manager')}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  state.activeRole === 'manager'
                    ? 'bg-[#EFC4A2] text-[#033E35]'
                    : 'text-[#FCF8F1]/80 hover:text-white'
                }`}
              >
                Manager Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex max-w-[1640px] w-full mx-auto">
        {/* Desktop Collapsible Sidebar (248px expanded / 68px collapsed) */}
        <aside
          className={`no-print hidden lg:flex lg:flex-col border-r border-[#E6EAE6] bg-white transition-all duration-200 shrink-0 ${
            collapsed ? 'lg:w-[68px]' : 'lg:w-[248px]'
          }`}
        >
          <div
            className={`h-16 border-b border-[#E6EAE6] flex items-center ${
              collapsed ? 'justify-center px-2' : 'justify-between px-4'
            }`}
          >
            {!collapsed && (
              <div className="min-w-0">
                <Link
                  to="/"
                  className="font-editorial text-xl font-semibold text-[#033E35] truncate block"
                >
                  The Wooden Whisk
                </Link>
                <p className="text-[11px] text-[#66736E] truncate">
                  {mode === 'manager' ? 'Manager Operations' : 'Staff Queue'}
                </p>
              </div>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="p-1.5 rounded-lg border border-[#E6EAE6] text-[#66736E] hover:text-[#202D27] hover:bg-[#F7F8F6]"
            >
              {collapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          </div>

          <nav aria-label="Dashboard navigation" className="flex-1 p-3 space-y-5 overflow-y-auto">
            {mode === 'manager' ? (
              <>
                <div className="space-y-1">
                  {!collapsed && (
                    <p className="px-3 pb-1 text-[10px] uppercase tracking-[0.14em] font-semibold text-[#66736E]">
                      Operations
                    </p>
                  )}
                  {operationsLinks.map(renderManagerLink)}
                </div>

                <div className="space-y-1">
                  {!collapsed && (
                    <p className="px-3 pb-1 text-[10px] uppercase tracking-[0.14em] font-semibold text-[#66736E]">
                      Management
                    </p>
                  )}
                  {managementLinks.map(renderManagerLink)}
                </div>
              </>
            ) : (
              <>
                <div className="space-y-1">
                  <NavLink
                    to="/staff-demo"
                    end
                    title={collapsed ? 'Assigned Queue & Prep' : undefined}
                    className={({ isActive }) =>
                      `flex items-center ${
                        collapsed ? 'justify-center px-2' : 'px-3'
                      } gap-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                        isActive
                          ? 'bg-[#075346] text-[#FCF8F1] font-semibold'
                          : 'text-[#66736E] hover:bg-[#F7F8F6]'
                      }`
                    }
                  >
                    <ClipboardList className="w-4 h-4 shrink-0 text-[#EFC4A2]" />
                    {!collapsed && <span>Assigned Queue &amp; Prep</span>}
                  </NavLink>
                </div>

                {!collapsed && (
                  <div className="p-3.5 rounded-xl bg-[#F7F8F6] border border-[#E6EAE6] text-xs text-[#66736E] space-y-1.5">
                    <div className="flex items-center gap-1.5 font-semibold text-[#202D27]">
                      <ShieldAlert className="w-3.5 h-3.5 text-[#075346]" />
                      <span>Staff Scope</span>
                    </div>
                    <p className="leading-relaxed text-[11px]">
                      Staff review enquiries, draft quotes, and update kitchen prep tasks. Final
                      approvals &amp; settings require Manager role.
                    </p>
                  </div>
                )}
              </>
            )}

            <div className="pt-4 border-t border-[#E6EAE6] space-y-1">
              {!collapsed && (
                <p className="px-3 pb-1 text-[10px] uppercase tracking-[0.14em] font-semibold text-[#66736E]">
                  System
                </p>
              )}
              <Link
                to="/demo-guide"
                title={collapsed ? 'Demo Guide' : undefined}
                className={`flex items-center ${
                  collapsed ? 'justify-center px-2' : 'px-3'
                } gap-2.5 py-2 rounded-lg text-[13px] font-medium text-[#66736E] hover:bg-[#F7F8F6] hover:text-[#202D27]`}
              >
                <BookOpen className="w-4 h-4 shrink-0 text-[#075346]" />
                {!collapsed && <span>Demo Guide</span>}
              </Link>
              <Link
                to="/"
                title={collapsed ? 'Public Website' : undefined}
                className={`flex items-center ${
                  collapsed ? 'justify-center px-2' : 'px-3'
                } gap-2.5 py-2 rounded-lg text-[13px] font-medium text-[#66736E] hover:bg-[#F7F8F6] hover:text-[#202D27]`}
              >
                <ExternalLink className="w-4 h-4 shrink-0 text-[#66736E]" />
                {!collapsed && <span>Public Website</span>}
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                title={collapsed ? 'Sign Out' : undefined}
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'px-3'
                } gap-2.5 py-2 rounded-lg text-[13px] font-medium text-[#66736E] hover:bg-[#F7F8F6] hover:text-[#202D27] text-left`}
              >
                <LogOut className="w-4 h-4 shrink-0 text-[#66736E]" />
                {!collapsed && <span>Exit Demo</span>}
              </button>
            </div>
          </nav>

          {/* Active Demo Profile Card */}
          <div className="p-3.5 border-t border-[#E6EAE6] bg-[#F7F8F6]/80">
            {collapsed ? (
              <div
                title={activeUser?.displayName ?? 'Preview Visitor'}
                className="w-8 h-8 mx-auto rounded-lg bg-[#075346] text-[#FCF8F1] flex items-center justify-center text-xs font-semibold"
              >
                {(activeUser?.displayName ?? 'PV')
                  .split(' ')
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join('')}
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#075346] text-[#FCF8F1] flex items-center justify-center text-xs font-semibold shrink-0">
                  {(activeUser?.displayName ?? 'PV')
                    .split(' ')
                    .map((p) => p[0])
                    .slice(0, 2)
                    .join('')}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#202D27] truncate">
                    {activeUser?.displayName ?? 'Preview Visitor'}
                  </p>
                  <p className="text-[11px] text-[#66736E] truncate">
                    {activeUser?.title ?? 'Select Staff or Manager'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Bar */}
          <header className="no-print bg-white border-b border-[#E6EAE6] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen((p) => !p)}
                aria-label="Toggle dashboard menu"
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E6EAE6] text-[#202D27]"
              >
                {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-semibold text-[#202D27] truncate tracking-tight font-sans">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs text-[#66736E] truncate hidden sm:block">{subtitle}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {mode === 'manager' && (
                <Link
                  to="/manager-demo/notifications"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6EAE6] text-xs font-medium text-[#202D27] hover:bg-[#F7F8F6] whitespace-nowrap"
                >
                  <Bell className="w-3.5 h-3.5 text-[#075346]" />
                  <span className="hidden sm:inline">Notifications</span>
                  {unreadCount > 0 && (
                    <span className="font-mono tabular-nums font-semibold text-[#FCF8F1] bg-[#075346] px-1.5 py-0.5 rounded text-[11px]">
                      {unreadCount}
                    </span>
                  )}
                </Link>
              )}
              <Link
                to="/catering/enquiry"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#075346] text-[#FCF8F1] hover:bg-[#033E35] transition-colors whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Enquiry</span>
              </Link>
            </div>
          </header>

          {/* Mobile Drawer */}
          {sidebarOpen && (
            <div className="no-print lg:hidden bg-white border-b border-[#E6EAE6] p-4 space-y-1">
              {mode === 'manager' ? (
                [...operationsLinks, ...managementLinks].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-2 rounded-lg text-sm font-medium ${
                        isActive
                          ? 'bg-[#075346] text-[#FCF8F1] font-semibold'
                          : 'text-[#66736E]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))
              ) : (
                <NavLink
                  to="/staff-demo"
                  onClick={() => setSidebarOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium bg-[#075346] text-[#FCF8F1]"
                >
                  Assigned Queue &amp; Prep
                </NavLink>
              )}
              <div className="pt-2 border-t border-[#E6EAE6] flex gap-2">
                <Link
                  to="/demo-guide"
                  onClick={() => setSidebarOpen(false)}
                  className="flex-1 text-center py-2 text-xs font-medium border border-[#E6EAE6] rounded-lg"
                >
                  Demo Guide
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex-1 text-center py-2 text-xs font-medium border border-[#E6EAE6] rounded-lg"
                >
                  Exit Demo
                </button>
              </div>
            </div>
          )}

          {/* Content */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">{children}</main>
        </div>
      </div>
    </div>
  );
};
