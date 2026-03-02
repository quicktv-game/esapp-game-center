import {
  User,
  Settings,
  Edit,
  Gamepad2,
  Trophy,
  LogOut,
  Medal,
  TrendingUp,
} from 'lucide-react';
import { Link } from 'react-router';
import { currentUser, mockGames, mockRankings } from '../data/mockData';
import { GameIconCard } from '../components/GameIconCard';

export default function Profile() {
  const recentGames = mockGames.slice(0, 6);
  
  // 获取当前用户的排行榜记录
  const userRankings = mockRankings.filter(
    (ranking) => ranking.user.id === currentUser.id
  );

  return (
    <div className="space-y-6">
      {/* 用户信息卡片 */}
      <div className="bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl p-8 text-white">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-24 h-24 rounded-full object-cover ring-4 ring-white/30"
              />
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-white text-orange-600 rounded-full flex items-center justify-center hover:bg-orange-50 transition-colors">
                <Edit className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold">{currentUser.name}</h2>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg">
                  Lv.{currentUser.level}
                </span>
                <span className="text-sm opacity-90">
                  经验值: {currentUser.exp} / 10000
                </span>
              </div>
            </div>
          </div>
          <button className="px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg transition-colors flex items-center gap-2">
            <Settings className="w-5 h-5" />
            设置
          </button>
        </div>

        {/* 经验条 */}
        <div className="space-y-2">
          <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${(currentUser.exp / 10000) * 100}%` }}
            />
          </div>
          <p className="text-sm opacity-90">距离下一级还需 {10000 - currentUser.exp} 经验</p>
        </div>
      </div>

      {/* 统计数据 */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
              <Gamepad2 className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">游玩次数</p>
              <p className="text-2xl font-bold text-white">
                {currentUser.gamesPlayed}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <Trophy className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">最高排名</p>
              <p className="text-2xl font-bold text-white">
                {userRankings.length > 0 ? `#${Math.min(...userRankings.map(r => r.rank))}` : '--'}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <Medal className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm">上榜次数</p>
              <p className="text-2xl font-bold text-white">{userRankings.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 最近游玩 */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
        <h3 className="text-xl font-bold text-white mb-4">最近游玩</h3>
        <div className="grid grid-cols-6 gap-4">
          {recentGames.map((game) => (
            <GameIconCard key={game.id} game={game} />
          ))}
        </div>
      </div>

      {/* 我的排行榜记录 */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="w-6 h-6 text-yellow-500" />
          <h3 className="text-xl font-bold text-white">我的排行榜</h3>
        </div>
        
        {userRankings.length > 0 ? (
          <div className="space-y-3">
            {userRankings.map((ranking) => (
              <div
                key={ranking.gameName}
                className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xl ${
                      ranking.rank === 1
                        ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-white'
                        : ranking.rank === 2
                        ? 'bg-gradient-to-br from-slate-400 to-slate-600 text-white'
                        : ranking.rank === 3
                        ? 'bg-gradient-to-br from-amber-700 to-amber-900 text-white'
                        : 'bg-slate-600 text-slate-200'
                    }`}
                  >
                    #{ranking.rank}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">
                      {ranking.gameName}
                    </h4>
                    <p className="text-slate-400 text-sm">得分: {ranking.score.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    to="/ranking"
                    className="px-4 py-2 bg-orange-500/20 hover:bg-orange-500/30 text-orange-400 rounded-lg transition-colors text-sm"
                  >
                    查看排行
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Trophy className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400">暂无排行榜记录</p>
            <p className="text-slate-500 text-sm mt-1">快去游玩游戏，争夺排行榜名次吧！</p>
          </div>
        )}
      </div>

      {/* 退出登录 */}
      <button className="w-full py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/50 text-red-400 rounded-lg transition-colors flex items-center justify-center gap-2">
        <LogOut className="w-5 h-5" />
        退出登录
      </button>
    </div>
  );
}