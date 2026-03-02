import { useState } from 'react';
import { Search as SearchIcon, X, Delete, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { mockGames } from '../data/mockData';
import { GameIconCard } from '../components/GameIconCard';

export default function Search() {
  const [searchText, setSearchText] = useState('');
  const [searchResults, setSearchResults] = useState(mockGames);

  // 竖向键盘布局 - 5列布局
  const keyboardLayout = [
    ['A', 'B', 'C', 'D', 'E'],
    ['F', 'G', 'H', 'I', 'J'],
    ['K', 'L', 'M', 'N', 'O'],
    ['P', 'Q', 'R', 'S', 'T'],
    ['U', 'V', 'W', 'X', 'Y'],
    ['Z', '0', '1', '2', '3'],
    ['4', '5', '6', '7', '8'],
    ['9', '空格', '删除', '清空'],
  ];

  const handleKeyPress = (key: string) => {
    if (key === '空格') {
      const newText = searchText + ' ';
      setSearchText(newText);
      performSearch(newText);
    } else if (key === '删除') {
      handleBackspace();
    } else if (key === '清空') {
      handleClear();
    } else {
      const newText = searchText + key;
      setSearchText(newText);
      performSearch(newText);
    }
  };

  const handleBackspace = () => {
    const newText = searchText.slice(0, -1);
    setSearchText(newText);
    performSearch(newText);
  };

  const handleClear = () => {
    setSearchText('');
    setSearchResults(mockGames);
  };

  const performSearch = (query: string) => {
    if (!query.trim()) {
      setSearchResults(mockGames);
      return;
    }

    const filtered = mockGames.filter(
      (game) =>
        game.name.toLowerCase().includes(query.toLowerCase()) ||
        game.description.toLowerCase().includes(query.toLowerCase()) ||
        game.category.toLowerCase().includes(query.toLowerCase()) ||
        game.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()))
    );
    setSearchResults(filtered);
  };

  const getButtonStyle = (key: string) => {
    if (key === '删除') {
      return 'bg-gradient-to-b from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 col-span-1';
    }
    if (key === '清空') {
      return 'bg-gradient-to-b from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600 col-span-1';
    }
    if (key === '空格') {
      return 'bg-gradient-to-b from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 col-span-1';
    }
    return 'bg-gradient-to-b from-slate-700 to-slate-800 hover:from-orange-500 hover:to-orange-600';
  };

  return (
    <div className="grid grid-cols-[420px_1fr] gap-8 h-full">
      {/* 左侧：虚拟键盘区域 */}
      <div className="space-y-6 flex flex-col">
        {/* 搜索标题 */}
        <div className="flex items-center gap-3">
          <SearchIcon className="w-8 h-8 text-orange-400" />
          <h2 className="text-3xl font-bold text-white">游戏搜索</h2>
        </div>

        {/* 搜索输入显示 */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-5">
          <div className="flex items-center gap-3 mb-2">
            <SearchIcon className="w-5 h-5 text-slate-400" />
            <span className="text-slate-400 text-sm">搜索内容</span>
          </div>
          <div className="min-h-[100px] max-h-[140px] bg-slate-900/50 rounded-lg p-4 border-2 border-orange-500/30 relative overflow-y-auto">
            <p className="text-2xl text-white break-all leading-relaxed">
              {searchText || <span className="text-slate-600">请使用键盘输入...</span>}
            </p>
            {searchText && (
              <button
                onClick={handleClear}
                className="absolute top-2 right-2 w-8 h-8 bg-slate-700 hover:bg-slate-600 rounded-lg flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            )}
          </div>
        </div>

        {/* 竖向虚拟键盘 */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-5 flex-1 overflow-y-auto">
          <div className="space-y-2">
            {keyboardLayout.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className={`grid gap-2 ${
                  rowIndex === keyboardLayout.length - 1
                    ? 'grid-cols-4'
                    : 'grid-cols-5'
                }`}
              >
                {row.map((key) => (
                  <button
                    key={key}
                    onClick={() => handleKeyPress(key)}
                    className={`h-14 ${getButtonStyle(
                      key
                    )} text-white font-bold rounded-lg transition-all hover:scale-105 shadow-lg active:scale-95 text-lg`}
                  >
                    {key === '删除' ? (
                      <div className="flex items-center justify-center gap-1">
                        <Delete className="w-5 h-5" />
                        <span className="text-sm">删除</span>
                      </div>
                    ) : key === '清空' ? (
                      <div className="flex items-center justify-center gap-1">
                        <X className="w-5 h-5" />
                        <span className="text-sm">清空</span>
                      </div>
                    ) : (
                      key
                    )}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 提示信息 */}
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
          <p className="text-blue-300 text-sm text-center">
            💡 支持搜索游戏名称、分类、标签
          </p>
        </div>
      </div>

      {/* 右侧：搜索结果 */}
      <div className="space-y-6 overflow-y-auto pr-2">
        <div className="flex items-center justify-between sticky top-0 bg-slate-900/80 backdrop-blur-sm py-2 z-10">
          <h3 className="text-xl font-bold text-white">
            搜索结果 ({searchResults.length})
          </h3>
          {searchText && (
            <span className="text-slate-400">
              关键词: <span className="text-orange-400">"{searchText}"</span>
            </span>
          )}
        </div>

        {searchResults.length > 0 ? (
          <div className="grid grid-cols-5 gap-4">
            {searchResults.map((game) => (
              <GameIconCard key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <SearchIcon className="w-16 h-16 text-slate-600 mb-4" />
            <p className="text-slate-400 text-lg mb-2">未找到相关游戏</p>
            <p className="text-slate-500 text-sm">
              请尝试其他关键词或清空搜索重新开始
            </p>
          </div>
        )}
      </div>
    </div>
  );
}