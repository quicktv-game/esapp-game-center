import { Trophy, Medal, TrendingUp } from 'lucide-react';
import { mockRankings, currentUser } from '../data/mockData';
import { Bell, Gift, Clock, Settings } from 'lucide-react';

export default function Ranking() {
  return (
    <div className="space-y-6">
      {/* 顶部运营位 */}
      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white rounded-lg transition-all shadow-lg shadow-orange-500/30">
          <Bell className="w-4 h-4" />
          <span className="text-sm font-medium">消息通知</span>
          <span className="px-1.5 py-0.5 bg-red-500 text-white text-xs rounded-full">3</span>
        </button>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 hover:border-orange-500/50 text-slate-200 rounded-lg transition-all">
          <Gift className="w-4 h-4" />
          <span className="text-sm font-medium">每日奖励</span>
        </button>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 hover:border-orange-500/50 text-slate-200 rounded-lg transition-all">
          <Clock className="w-4 h-4" />
          <span className="text-sm font-medium">最近游玩</span>
        </button>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 hover:border-orange-500/50 text-slate-200 rounded-lg transition-all">
          <Settings className="w-4 h-4" />
          <span className="text-sm font-medium">设置</span>
        </button>
        
        <div className="ml-auto flex items-center gap-3 text-slate-400 text-sm">
          <span>少儿守护</span>
          <span>长辈模式</span>
          <span className="text-white">21:51</span>
        </div>
      </div>

      {/* 标题 */}
      <div className="flex items-center gap-3">
        <Trophy className="w-8 h-8 text-yellow-500" />
        <h2 className="text-3xl font-bold text-white">排行榜</h2>
      </div>

      {/* 排行榜类型切换 */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {['综合', '本周', '本月', '赛车狂飙', '跑酷大冒险', '糖果消消乐'].map(
          (type) => (
            <button
              key={type}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                type === '综合'
                  ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg shadow-orange-500/30'
                  : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {type}
            </button>
          )
        )}
      </div>

      {/* 前三名展示 */}
      <div className="grid grid-cols-3 gap-4">
        {mockRankings.slice(0, 3).map((item, index) => (
          <div
            key={item.user.id}
            className={`relative bg-gradient-to-br rounded-xl p-6 text-white ${
              index === 0
                ? 'from-yellow-500 to-yellow-600 order-2'
                : index === 1
                ? 'from-slate-500 to-slate-600 order-1'
                : 'from-amber-700 to-amber-800 order-3'
            }`}
          >
            <div className="absolute top-4 right-4">
              {index === 0 ? (
                <Trophy className="w-8 h-8" />
              ) : (
                <Medal className="w-8 h-8" />
              )}
            </div>
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="relative">
                <img
                  src={item.user.avatar}
                  alt={item.user.name}
                  className="w-20 h-20 rounded-full object-cover ring-4 ring-white/50"
                />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-white text-black rounded-full flex items-center justify-center font-bold">
                  {item.rank}
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg">{item.user.name}</h3>
                <p className="text-sm opacity-90">Lv.{item.user.level}</p>
              </div>
              <div className="w-full pt-3 border-t border-white/30">
                <p className="text-sm opacity-90">得分</p>
                <p className="text-2xl font-bold">{item.score.toLocaleString()}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 排行榜列表 */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-800/90 backdrop-blur-sm">
              <tr className="border-b border-slate-700/50">
                <th className="px-6 py-4 text-left text-slate-400 font-medium">
                  排名
                </th>
                <th className="px-6 py-4 text-left text-slate-400 font-medium">
                  玩家
                </th>
                <th className="px-6 py-4 text-left text-slate-400 font-medium">
                  等级
                </th>
                <th className="px-6 py-4 text-left text-slate-400 font-medium">
                  游戏
                </th>
                <th className="px-6 py-4 text-left text-slate-400 font-medium">
                  得分
                </th>
                <th className="px-6 py-4 text-left text-slate-400 font-medium">
                  趋势
                </th>
              </tr>
            </thead>
            <tbody>
              {mockRankings.map((item) => (
                <tr
                  key={item.user.id}
                  className="border-b border-slate-700/30 hover:bg-slate-700/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div
                      className={`font-bold ${
                        item.rank <= 3
                          ? 'text-yellow-500'
                          : item.rank === 4
                          ? 'text-blue-400'
                          : 'text-slate-400'
                      }`}
                    >
                      #{item.rank}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.user.avatar}
                        alt={item.user.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <span className="text-white font-medium">
                        {item.user.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-sm">
                      Lv.{item.user.level}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-300">{item.gameName}</td>
                  <td className="px-6 py-4 text-white font-semibold">
                    {item.score.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-green-400">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-sm">+{Math.floor(Math.random() * 10)}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}