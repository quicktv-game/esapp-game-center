import { Link } from 'react-router';
import { Game } from '../data/mockData';
import { Star, Users } from 'lucide-react';

interface GameIconCardProps {
  game: Game;
}

export function GameIconCard({ game }: GameIconCardProps) {
  return (
    <Link
      to={`/game/${game.id}`}
      className="group bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 hover:border-orange-500/50 transition-all hover:shadow-xl hover:shadow-orange-500/20 hover:-translate-y-1"
    >
      {/* 正方形游戏图标 */}
      <div className="relative w-full aspect-square rounded-lg overflow-hidden mb-3">
        <img
          src={game.icon}
          alt={game.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {/* 标签 */}
        {(game.hot || game.new) && (
          <div className="absolute top-2 left-2 flex gap-1">
            {game.hot && (
              <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded">
                HOT
              </span>
            )}
            {game.new && (
              <span className="px-2 py-0.5 bg-green-500 text-white text-xs font-bold rounded">
                NEW
              </span>
            )}
          </div>
        )}
        {/* 类型标签 */}
        <div className="absolute bottom-2 right-2">
          <span className="px-2 py-0.5 bg-slate-900/80 backdrop-blur-sm text-slate-300 text-xs rounded">
            {game.type}
          </span>
        </div>
      </div>

      {/* 游戏信息 */}
      <div className="space-y-2">
        <h4 className="text-lg font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-1">
          {game.name}
        </h4>
        <p className="text-sm text-slate-400 line-clamp-1">{game.category}</p>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="w-4 h-4 fill-yellow-500" />
            <span>{game.rating}</span>
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <Users className="w-4 h-4" />
            <span>{(game.players / 10000).toFixed(1)}万</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
