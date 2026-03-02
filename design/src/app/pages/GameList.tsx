import { useState } from 'react';
import { Search, Star, Users, Bell, Gift, Clock, Settings } from 'lucide-react';
import { Link } from 'react-router';
import { mockGames, categories } from '../data/mockData';
import { GameIconCard } from '../components/GameIconCard';

export default function GameList() {
  const [selectedCategory, setSelectedCategory] = useState('全部');
  
  const filteredGames = selectedCategory === '全部' 
    ? mockGames 
    : mockGames.filter(game => game.category === selectedCategory);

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

      {/* 分类筛选 */}
      <div className="flex gap-2 flex-1 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg shadow-orange-500/30'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* 游戏网格 */}
      <div className="grid grid-cols-6 gap-4">
        {filteredGames.map((game) => (
          <GameIconCard key={game.id} game={game} />
        ))}
      </div>

      {/* 空状态 */}
      {filteredGames.length === 0 && (
        <div className="text-center py-20">
          <p className="text-slate-400 text-lg">暂无游戏</p>
        </div>
      )}
    </div>
  );
}