import { Link, Outlet, useLocation } from 'react-router';
import {
  Home,
  Gamepad2,
  Trophy,
  User,
  Users,
  List,
  Search,
} from 'lucide-react';

const topTabs = [
  { path: '/profile', label: '我的', icon: User },
  { path: '/search', label: '搜索', icon: Search },
];

const mainTabs = [
  { path: '/', label: '首页', icon: Home },
  { path: '/games', label: '游戏列表', icon: List },
  { path: '/community', label: '社区', icon: Users },
  { path: '/ranking', label: '排行榜', icon: Trophy },
];

export function Layout() {
  const location = useLocation();

  return (
    <div className="w-screen h-screen overflow-hidden flex items-center justify-center bg-black">
      <div className="w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex overflow-hidden">
        {/* 左侧导航栏 */}
        <aside className="w-72 h-full bg-slate-900/80 backdrop-blur-sm border-r border-slate-700/50 flex flex-col">
          {/* Logo区域 */}
          <div className="p-8 border-b border-slate-700/50">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/50">
                <Gamepad2 className="w-9 h-9 text-white" />
              </div>
              <div className="text-center">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">小柚快游戏</h1>
                <p className="text-sm text-slate-400 mt-1">快乐游戏时光</p>
              </div>
            </div>
          </div>
          
          {/* 顶部Tab - 我的和搜索 */}
          <nav className="px-6 pt-6 pb-4">
            <div className="space-y-2">
              {topTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = location.pathname === tab.path;
                
                return (
                  <Link
                    key={tab.path}
                    to={tab.path}
                    className={`flex items-center gap-4 px-6 py-3 rounded-xl transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg shadow-orange-500/30'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="text-lg font-medium">{tab.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* 分隔线 */}
          <div className="mx-6 border-t border-slate-700/50"></div>

          {/* 主导航Tab */}
          <nav className="flex-1 px-6 py-6">
            <div className="space-y-2">
              {mainTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = location.pathname === tab.path;
                
                return (
                  <Link
                    key={tab.path}
                    to={tab.path}
                    className={`flex items-center gap-4 px-6 py-3 rounded-xl transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg shadow-orange-500/30'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="text-lg font-medium">{tab.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* 底部信息 */}
          <div className="p-8 border-t border-slate-700/50">
            <p className="text-center text-slate-400 text-sm">
              © 2026 小柚快游戏
            </p>
          </div>
        </aside>

        {/* 主内容区域 */}
        <main className="flex-1 h-full overflow-y-auto">
          <div className="w-full min-h-full p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}