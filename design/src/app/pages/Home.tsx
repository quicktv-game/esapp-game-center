import { Link } from 'react-router';
import { mockGames } from '../data/mockData';
import { Flame, Sparkles, Star, Users, Play, TrendingUp, Gamepad2, Bell, Gift, Clock, Settings } from 'lucide-react';
import { GameIconCard } from '../components/GameIconCard';
import { useState } from 'react';

export default function Home() {
  const hotGames = mockGames.filter((game) => game.hot).slice(0, 6);
  const newGames = mockGames.filter((game) => game.new).slice(0, 4);
  const recommendedGames = mockGames.slice(0, 12);
  const allGames = mockGames.slice(0, 18);
  
  const [focusedGame, setFocusedGame] = useState(hotGames[0]);

  return (
    <div className="space-y-6">
      {/* 视频预览区域 + 横向推荐 - 操作区融入其中 */}
      <div className="relative -mx-8 -mt-6">
        {/* 上半部分：视频预览区域 */}
        <div className="relative h-[480px]">
          {/* 背景视频/图片 */}
          <img
            src={focusedGame.cover}
            alt={focusedGame.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          
          {/* 渐变遮罩 */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-black/40"></div>

          {/* 顶部运营位 - 融入视频区域 */}
          <div className="absolute top-0 left-0 right-0 z-10 flex items-center gap-4 px-8 py-5">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white rounded-lg transition-all shadow-lg shadow-orange-500/30">
              <Bell className="w-4 h-4" />
              <span className="text-sm font-medium">消息通知</span>
              <span className="px-1.5 py-0.5 bg-red-500 text-white text-xs rounded-full">3</span>
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-black/30 hover:bg-black/50 backdrop-blur-md border border-white/10 hover:border-orange-500/50 text-white rounded-lg transition-all">
              <Gift className="w-4 h-4" />
              <span className="text-sm font-medium">每日奖励</span>
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-black/30 hover:bg-black/50 backdrop-blur-md border border-white/10 hover:border-orange-500/50 text-white rounded-lg transition-all">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">最近游玩</span>
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-black/30 hover:bg-black/50 backdrop-blur-md border border-white/10 hover:border-orange-500/50 text-white rounded-lg transition-all">
              <Settings className="w-4 h-4" />
              <span className="text-sm font-medium">设置</span>
            </button>
            
            <div className="ml-auto flex items-center gap-3 text-white/60 text-sm">
              <span className="hover:text-white transition-colors cursor-pointer">少儿守护</span>
              <span className="hover:text-white transition-colors cursor-pointer">长辈模式</span>
              <span className="text-white font-medium">21:51</span>
            </div>
          </div>

          {/* 左侧游戏信息 - 添加顶部padding避免与操作区重叠 */}
          <div className="relative h-full flex items-center pt-16">
            <div className="w-1/2 pl-8 pr-8 space-y-4">
              {/* 标签 */}
              <div className="flex items-center gap-3">
                {focusedGame.hot && (
                  <span className="px-3 py-1.5 bg-red-500 text-white text-sm font-bold rounded-md flex items-center gap-1.5">
                    <Flame className="w-4 h-4" />
                    热门
                  </span>
                )}
                {focusedGame.new && (
                  <span className="px-3 py-1.5 bg-green-500 text-white text-sm font-bold rounded-md flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    新品
                  </span>
                )}
                <span className="px-3 py-1.5 bg-slate-800/60 backdrop-blur-sm text-white text-sm rounded-md">
                  {focusedGame.type}
                </span>
              </div>

              {/* 游戏名称 */}
              <h2 className="text-5xl font-bold text-white leading-tight">
                {focusedGame.name}
              </h2>

              {/* 游戏描述 */}
              <p className="text-xl text-slate-200 leading-relaxed">
                {focusedGame.description}
              </p>

              {/* 评分和玩家数 */}
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                  <span className="text-white text-2xl font-bold">{focusedGame.rating}</span>
                  <span className="text-slate-300 text-lg">评分</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-6 h-6 text-slate-300" />
                  <span className="text-white text-2xl font-bold">{(focusedGame.players / 10000).toFixed(1)}万</span>
                  <span className="text-slate-300 text-lg">人在玩</span>
                </div>
              </div>

              {/* 标签列表 */}
              <div className="flex flex-wrap gap-2">
                {focusedGame.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-slate-800/60 backdrop-blur-sm text-slate-200 text-sm rounded-lg"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* 操作按钮 */}
              <div className="flex items-center gap-4 pt-2">
                <Link
                  to={`/game/${focusedGame.id}`}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white text-lg font-bold rounded-xl transition-all shadow-xl shadow-orange-500/50 hover:scale-105"
                >
                  <Play className="w-6 h-6" />
                  立即游玩
                </Link>
                <button className="px-8 py-4 bg-slate-800/60 hover:bg-slate-700/60 backdrop-blur-sm text-white text-lg font-medium rounded-xl transition-all border border-slate-600/50 hover:border-slate-500">
                  查看详情
                </button>
              </div>
            </div>

            {/* 右侧播放按钮（装饰性） */}
            <div className="absolute right-32 top-1/2 -translate-y-1/2">
              <button className="w-24 h-24 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center transition-all hover:scale-110 border border-white/20">
                <Play className="w-12 h-12 text-white ml-2" />
              </button>
            </div>
          </div>
        </div>

        {/* 下半部分：横向推荐游戏 - 无标题，直接融入 */}
        <div className="relative bg-gradient-to-b from-black/80 via-slate-900/60 to-transparent px-8 py-6">
          <div className="overflow-x-auto pb-2">
            <div className="flex gap-4 w-max">
              {hotGames.map((game) => (
                <div
                  key={game.id}
                  onMouseEnter={() => setFocusedGame(game)}
                  onFocus={() => setFocusedGame(game)}
                  className="w-56 flex-shrink-0 group cursor-pointer"
                >
                  <Link to={`/game/${game.id}`}>
                    <div className="bg-slate-800/40 backdrop-blur-sm rounded-lg overflow-hidden border border-slate-700/30 hover:border-orange-500/50 transition-all hover:shadow-xl hover:shadow-orange-500/20 hover:-translate-y-1">
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <img
                          src={game.cover}
                          alt={game.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-2 left-2 flex gap-2">
                          {game.hot && (
                            <span className="px-2 py-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs rounded flex items-center gap-1">
                              <Flame className="w-3 h-3" />
                              热门
                            </span>
                          )}
                          {game.new && (
                            <span className="px-2 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs rounded flex items-center gap-1">
                              <Sparkles className="w-3 h-3" />
                              新品
                            </span>
                          )}
                        </div>
                        <div className="absolute top-2 right-2 px-2 py-1 bg-black/70 backdrop-blur-sm text-white text-xs rounded">
                          {game.type}
                        </div>
                      </div>
                      <div className="p-3 space-y-1.5">
                        <h4 className="text-sm font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-1">
                          {game.name}
                        </h4>
                        <div className="flex items-center gap-3 text-xs text-slate-400">
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                            <span>{game.rating}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            <span>{(game.players / 10000).toFixed(1)}万</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 最新游戏 - 横向卡片 */}
      <section>
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-6 h-6 text-yellow-500" />
          <h3 className="text-2xl font-bold text-white">最新上线</h3>
        </div>
        <div className="grid grid-cols-4 gap-6">
          {newGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* 为你推荐 - 游戏图标网格 */}
      <section>
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-6 h-6 text-orange-500" />
          <h3 className="text-2xl font-bold text-white">为你推荐</h3>
        </div>
        <div className="grid grid-cols-6 gap-4">
          {recommendedGames.map((game) => (
            <GameIconCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* 全部游戏 - 游戏图标网格 */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 text-blue-500" />
            <h3 className="text-2xl font-bold text-white">全部游戏</h3>
          </div>
          <Link
            to="/games"
            className="text-orange-400 hover:text-orange-300 text-sm transition-colors"
          >
            查看更多 →
          </Link>
        </div>
        <div className="grid grid-cols-6 gap-4">
          {allGames.map((game) => (
            <GameIconCard key={game.id} game={game} />
          ))}
        </div>
      </section>
    </div>
  );
}

function GameCard({ game }: { game: any }) {
  return (
    <Link to={`/game/${game.id}`} className="group h-full">
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-slate-700/50 hover:border-orange-500/50 transition-all hover:shadow-xl hover:shadow-orange-500/20 hover:-translate-y-1 h-full flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden flex-shrink-0">
          <img
            src={game.cover}
            alt={game.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute top-2 left-2 flex gap-2">
            {game.hot && (
              <span className="px-2 py-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs rounded-md flex items-center gap-1">
                <Flame className="w-3 h-3" />
                热门
              </span>
            )}
            {game.new && (
              <span className="px-2 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs rounded-md flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                新品
              </span>
            )}
          </div>
          <div className="absolute top-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-sm text-white text-xs rounded-md">
            {game.type}
          </div>
        </div>
        <div className="p-3 space-y-2 flex-1 flex flex-col">
          <h4 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors">
            {game.name}
          </h4>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span>{game.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{(game.players / 10000).toFixed(1)}万</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-1 mt-auto">
            {game.tags.slice(0, 2).map((tag: string) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-slate-700/50 text-slate-300 text-xs rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}