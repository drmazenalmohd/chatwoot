'use client'

import { useState } from 'react'
import {
  Home,
  Bot,
  BarChart3,
  Settings,
  Search,
  Plus,
  Bell,
  Moon,
  Sun,
  Menu,
  X,
  MessageSquare,
  Users,
  TrendingUp,
  Star,
  MoreVertical,
  Edit,
  BarChart,
  Settings2,
  Power,
  Clock,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Mock Data
const stats = [
  {
    id: 1,
    label: 'إجمالي المحادثات',
    value: '12,450',
    change: '+12.5%',
    icon: MessageSquare,
    gradient: 'from-primary-500 to-primary-600',
    bgGradient: 'from-primary-50 to-primary-100',
  },
  {
    id: 2,
    label: 'البوتات النشطة',
    value: '8',
    change: '+2',
    icon: Bot,
    gradient: 'from-secondary-500 to-secondary-600',
    bgGradient: 'from-secondary-50 to-secondary-100',
  },
  {
    id: 3,
    label: 'معدل الاستجابة',
    value: '94%',
    change: '+3.2%',
    icon: TrendingUp,
    gradient: 'from-accent-500 to-accent-600',
    bgGradient: 'from-accent-50 to-accent-100',
  },
  {
    id: 4,
    label: 'رضا المستخدمين',
    value: '4.8',
    change: '+0.3',
    icon: Star,
    gradient: 'from-amber-500 to-amber-600',
    bgGradient: 'from-amber-50 to-amber-100',
  },
]

const bots = [
  {
    id: 1,
    name: 'بوت خدمة العملاء',
    description: 'مساعد ذكي للرد على استفسارات العملاء',
    status: 'active',
    conversations: 4521,
    lastActive: 'منذ 5 دقائق',
    satisfactionRate: 4.9,
  },
  {
    id: 2,
    name: 'بوت الحجوزات',
    description: 'نظام آلي لإدارة الحجوزات والمواعيد',
    status: 'active',
    conversations: 3240,
    lastActive: 'منذ 12 دقيقة',
    satisfactionRate: 4.7,
  },
  {
    id: 3,
    name: 'بوت المبيعات',
    description: 'مساعد مبيعات لعرض المنتجات والخدمات',
    status: 'active',
    conversations: 2890,
    lastActive: 'منذ ساعة',
    satisfactionRate: 4.8,
  },
  {
    id: 4,
    name: 'بوت الدعم الفني',
    description: 'حل المشاكل التقنية والإجابة على الأسئلة',
    status: 'inactive',
    conversations: 1799,
    lastActive: 'منذ 3 ساعات',
    satisfactionRate: 4.6,
  },
]

const navItems = [
  { id: 'home', label: 'الرئيسية', icon: Home },
  { id: 'bots', label: 'بوتاتي', icon: Bot },
  { id: 'analytics', label: 'التقارير', icon: BarChart3 },
  { id: 'settings', label: 'الإعدادات', icon: Settings },
]

export default function AeroChatDashboard() {
  const [activeNav, setActiveNav] = useState('home')
  const [darkMode, setDarkMode] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className={cn('min-h-screen', darkMode ? 'dark bg-slate-900' : 'bg-slate-50')}>
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 right-0 h-full bg-white shadow-lg transition-all duration-300 z-40',
          darkMode && 'bg-slate-800 border-l border-slate-700',
          sidebarCollapsed ? 'w-20' : 'w-72',
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-slate-200 dark:border-slate-700">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  AeroChat
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">بناء البوتات بذكاء</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden lg:flex items-center justify-center w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            {sidebarCollapsed ? (
              <ChevronLeft className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            ) : (
              <ChevronRight className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeNav === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200',
                  isActive
                    ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg shadow-primary-500/30'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700',
                  sidebarCollapsed && 'justify-center'
                )}
              >
                <Icon className={cn('w-5 h-5', isActive && 'animate-pulse')} />
                {!sidebarCollapsed && <span className="font-medium">{item.label}</span>}
              </button>
            )
          })}
        </nav>

        {/* User Profile */}
        {!sidebarCollapsed && (
          <div className="absolute bottom-0 right-0 left-0 p-4 border-t border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer transition-colors">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white font-semibold">
                م
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">محمد أحمد</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">mohamed@aerochat.com</p>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <main
        className={cn(
          'transition-all duration-300',
          sidebarCollapsed ? 'lg:mr-20' : 'lg:mr-72'
        )}
      >
        {/* Header */}
        <header className="sticky top-0 z-20 bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between h-20 px-6 lg:px-8">
            <div className="flex items-center gap-4 flex-1">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-slate-600 dark:text-slate-300" />
                ) : (
                  <Menu className="w-6 h-6 text-slate-600 dark:text-slate-300" />
                )}
              </button>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">لوحة التحكم</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  أهلاً بك في AeroChat
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-xl w-80">
                <Search className="w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="ابحث عن بوت..."
                  className="flex-1 bg-transparent border-none outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
                />
              </div>

              {/* CTA Button */}
              <button className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-xl font-semibold shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 hover:scale-105 transition-all duration-200">
                <Plus className="w-5 h-5" />
                <span className="hidden sm:inline">إنشاء بوت جديد</span>
              </button>

              {/* Notifications */}
              <button className="relative p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                <Bell className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>

              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                {darkMode ? (
                  <Sun className="w-5 h-5 text-yellow-500" />
                ) : (
                  <Moon className="w-5 h-5 text-slate-600" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6 lg:p-8 space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.id}
                  className={cn(
                    'relative overflow-hidden rounded-card bg-white dark:bg-slate-800 p-6 shadow-soft hover:shadow-card-hover transition-all duration-300 hover:scale-[1.02] cursor-pointer group',
                    'border border-slate-200 dark:border-slate-700'
                  )}
                >
                  {/* Background Gradient */}
                  <div
                    className={cn(
                      'absolute top-0 left-0 right-0 h-24 opacity-10 bg-gradient-to-br',
                      stat.bgGradient
                    )}
                  />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={cn(
                          'p-3 rounded-xl bg-gradient-to-br shadow-lg group-hover:scale-110 transition-transform duration-300',
                          stat.gradient
                        )}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-xs font-semibold text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-lg">
                        {stat.change}
                      </span>
                    </div>
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
                      {stat.value}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Bots List */}
          <div className="bg-white dark:bg-slate-800 rounded-card shadow-soft border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    البوتات الخاصة بك
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    إدارة ومراقبة جميع البوتات
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                    الكل
                  </button>
                  <button className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                    نشط
                  </button>
                  <button className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                    غير نشط
                  </button>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 dark:bg-slate-900/50">
                  <tr>
                    <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      البوت
                    </th>
                    <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      الحالة
                    </th>
                    <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      المحادثات
                    </th>
                    <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      التقييم
                    </th>
                    <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      آخر نشاط
                    </th>
                    <th className="text-right px-6 py-4 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      الإجراءات
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  {bots.map((bot) => (
                    <tr
                      key={bot.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center flex-shrink-0">
                            <Bot className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900 dark:text-white">
                              {bot.name}
                            </p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                              {bot.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div
                            className={cn(
                              'w-2 h-2 rounded-full',
                              bot.status === 'active' ? 'bg-green-500' : 'bg-slate-400'
                            )}
                          />
                          <span
                            className={cn(
                              'text-sm font-medium',
                              bot.status === 'active'
                                ? 'text-green-600 dark:text-green-400'
                                : 'text-slate-500 dark:text-slate-400'
                            )}
                          >
                            {bot.status === 'active' ? 'نشط' : 'غير نشط'}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-slate-400" />
                          <span className="text-sm font-medium text-slate-900 dark:text-white">
                            {bot.conversations.toLocaleString()}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span className="text-sm font-medium text-slate-900 dark:text-white">
                            {bot.satisfactionRate}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-slate-400" />
                          <span className="text-sm text-slate-500 dark:text-slate-400">
                            {bot.lastActive}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors group">
                            <Edit className="w-4 h-4 text-slate-400 group-hover:text-primary-500" />
                          </button>
                          <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors group">
                            <BarChart className="w-4 h-4 text-slate-400 group-hover:text-accent-500" />
                          </button>
                          <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors group">
                            <Settings2 className="w-4 h-4 text-slate-400 group-hover:text-slate-600" />
                          </button>
                          <button className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors group">
                            <Power className="w-4 h-4 text-slate-400 group-hover:text-red-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
