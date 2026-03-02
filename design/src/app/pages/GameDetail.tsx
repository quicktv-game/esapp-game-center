import { useParams, Link, useNavigate } from 'react-router';
import { mockGames } from '../data/mockData';
import { Star, Users, ArrowLeft, Play, Share2, Heart, Gamepad2, Smartphone, ChevronLeft, ChevronRight, Download, Trophy, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export default function GameDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentScreenshot, setCurrentScreenshot] = useState(0);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [showFullFeatures, setShowFullFeatures] = useState(false);
  const game = mockGames.find((g) => g.id === id);

  if (!game) {
    return (
      <div className="fixed inset-0 bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-400 text-xl mb-4">游戏不存在</p>
          <Link
            to="/games"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-lg hover:from-orange-600 hover:to-yellow-600 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            返回游戏列表
          </Link>
        </div>
      </div>
    );
  }

  // 模拟游戏截图数据
  const screenshots = [
    game.cover,
    'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=450&fit=crop',
    'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&h=450&fit=crop',
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=450&fit=crop',
    'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&h=450&fit=crop',
  ];

  // 模拟更长的简介和特色
  const fullDescription = `${game.description} 这款游戏采用先进的游戏引擎打造，为玩家呈现精美的游戏画面和流畅的操作体验。游戏支持多种游戏模式，包括单人挑战、多人对战等，让玩家可以根据自己的喜好选择不同的玩法。同时，游戏还提供了丰富的关卡设计和道具系统，让游戏过程更加丰富多彩。`;
  
  const gameFeatures = [
    `精美的${game.type}画面，流畅的操作体验，采用先进的渲染技术`,
    '支持单人和多人模式，适合全家共享，最多支持4人同时游玩',
    '丰富的关卡和挑战，持续更新内容，每周都有新内容上线',
    '简单易上手，适合全年龄段玩家，从儿童到成人都能快速上手',
    '完善的成就系统，解锁各种奖励，展示你的游戏实力',
    '支持云存档功能，随时随地继续游戏进度',
  ];

  const handlePrevScreenshot = () => {
    setCurrentScreenshot((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  };

  const handleNextScreenshot = () => {
    setCurrentScreenshot((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-y-auto">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>

      <div className="relative max-w-[1920px] mx-auto h-full">
        {/* 返回按钮 - 固定在左上角 */}
        <button
          onClick={() => navigate(-1)}
          className="fixed top-8 left-8 z-50 flex items-center gap-2 px-6 py-3 bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/10 hover:border-orange-500/50 text-white rounded-lg transition-all group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          返回
        </button>

        {/* 顶部：大图展示区 - 视觉焦点 */}
        <div className="relative h-[600px] pt-24">
          {/* 游戏主图 */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={screenshots[currentScreenshot]}
              alt={game.name}
              className="w-full h-full object-cover"
            />
            
            {/* 渐变遮罩 - 从底部到顶部 */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-transparent to-slate-950/60"></div>

            {/* 左右切换按钮 */}
            <button
              onClick={handlePrevScreenshot}
              className="absolute left-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-black/60 hover:bg-black/80 backdrop-blur-md rounded-full flex items-center justify-center transition-all hover:scale-110 border border-white/20"
            >
              <ChevronLeft className="w-7 h-7 text-white" />
            </button>
            <button
              onClick={handleNextScreenshot}
              className="absolute right-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-black/60 hover:bg-black/80 backdrop-blur-md rounded-full flex items-center justify-center transition-all hover:scale-110 border border-white/20"
            >
              <ChevronRight className="w-7 h-7 text-white" />
            </button>

            {/* 大播放按钮 */}
            <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-2xl shadow-orange-500/50">
              <Play className="w-14 h-14 text-white ml-2" />
            </button>
          </div>

          {/* 游戏信息叠加在图片上 - 左下角 */}
          <div className="absolute bottom-0 left-0 right-0 px-16 pb-8">
            <div className="max-w-[1200px]">
              {/* 标签 */}
              <div className="flex items-center gap-3 mb-4">
                {game.hot && (
                  <span className="px-4 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white text-sm font-bold rounded-lg">
                    🔥 热门
                  </span>
                )}
                {game.new && (
                  <span className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-bold rounded-lg">
                    ✨ 新品
                  </span>
                )}
                <span className="px-4 py-2 bg-slate-800/80 backdrop-blur-md text-white text-sm rounded-lg border border-slate-700">
                  {game.type} 游戏
                </span>
              </div>

              {/* 游戏标题 */}
              <h1 className="text-6xl font-bold text-white mb-3">{game.name}</h1>
              <p className="text-2xl text-slate-300 mb-6">{game.category}</p>

              {/* 评分、标签、按钮区域 */}
              <div className="flex items-center gap-6">
                {/* 评分统计 */}
                <div className="flex items-center gap-6 px-6 py-4 bg-black/60 backdrop-blur-md rounded-xl border border-white/10">
                  <div className="flex items-center gap-2">
                    <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                    <span className="text-white text-2xl font-bold">{game.rating}</span>
                    <span className="text-slate-300 text-sm">评分</span>
                  </div>
                  <div className="w-px h-8 bg-slate-600"></div>
                  <div className="flex items-center gap-2">
                    <Users className="w-6 h-6 text-blue-400" />
                    <span className="text-white text-2xl font-bold">{(game.players / 10000).toFixed(1)}万</span>
                    <span className="text-slate-300 text-sm">玩家</span>
                  </div>
                  <div className="w-px h-8 bg-slate-600"></div>
                  <div className="flex items-center gap-2">
                    <Download className="w-6 h-6 text-green-400" />
                    <span className="text-white text-2xl font-bold">{(game.players / 5000).toFixed(1)}万</span>
                    <span className="text-slate-300 text-sm">下载</span>
                  </div>
                </div>

                {/* 操作按钮 */}
                <button className="px-10 py-4 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white text-xl font-bold rounded-xl flex items-center gap-3 transition-all shadow-2xl shadow-orange-500/50 hover:scale-105">
                  <Play className="w-6 h-6" />
                  立即游玩
                </button>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`px-5 py-4 rounded-xl border-2 transition-all ${
                    isFavorite
                      ? 'bg-red-500/20 border-red-500 text-red-500'
                      : 'bg-black/40 backdrop-blur-md border-white/20 text-white hover:border-white/40'
                  }`}
                >
                  <Heart className={`w-6 h-6 ${isFavorite ? 'fill-red-500' : ''}`} />
                </button>
                <button className="px-5 py-4 bg-black/40 backdrop-blur-md hover:bg-black/60 border-2 border-white/20 hover:border-white/40 text-white rounded-xl transition-all">
                  <Share2 className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>

          {/* 截图缩略图 - 右下角 */}
          <div className="absolute bottom-8 right-16 flex gap-3">
            {screenshots.map((screenshot, index) => (
              <button
                key={index}
                onClick={() => setCurrentScreenshot(index)}
                className={`relative w-32 aspect-video rounded-lg overflow-hidden border-2 transition-all hover:scale-105 ${
                  index === currentScreenshot
                    ? 'border-orange-500 shadow-lg shadow-orange-500/50'
                    : 'border-white/20 hover:border-white/40'
                }`}
              >
                <img
                  src={screenshot}
                  alt={`截图 ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* 底部：详细信息区 */}
        <div className="px-16 py-8 space-y-8">
          <div className="grid grid-cols-[1fr_400px] gap-12">
            {/* 左侧：主要信息 */}
            <div className="space-y-8">
              {/* 游戏简介 */}
              <div>
                <h3 className="text-white font-bold text-2xl mb-4">游戏简介</h3>
                <div className="relative">
                  <p className={`text-slate-300 leading-relaxed text-lg ${!showFullDescription ? 'line-clamp-3' : ''}`}>
                    {fullDescription}
                  </p>
                  <button
                    onClick={() => setShowFullDescription(!showFullDescription)}
                    className="mt-3 text-orange-400 hover:text-orange-300 text-base font-medium flex items-center gap-1 transition-colors"
                  >
                    {showFullDescription ? (
                      <>
                        收起 <ChevronUp className="w-5 h-5" />
                      </>
                    ) : (
                      <>
                        查看更多 <ChevronDown className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* 游戏特色 */}
              <div>
                <h3 className="text-white font-bold text-2xl mb-4">游戏特色</h3>
                <div className="relative">
                  <ul className="space-y-3 text-slate-300">
                    {(showFullFeatures ? gameFeatures : gameFeatures.slice(0, 3)).map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-orange-400 text-xl mt-0.5">•</span>
                        <span className="text-base leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  {gameFeatures.length > 3 && (
                    <button
                      onClick={() => setShowFullFeatures(!showFullFeatures)}
                      className="mt-3 text-orange-400 hover:text-orange-300 text-base font-medium flex items-center gap-1 transition-colors"
                    >
                      {showFullFeatures ? (
                        <>
                          收起 <ChevronUp className="w-5 h-5" />
                        </>
                      ) : (
                        <>
                          查看更多 <ChevronDown className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* 游戏标签 */}
              <div>
                <h3 className="text-white font-bold text-2xl mb-4">游戏标签</h3>
                <div className="flex flex-wrap gap-3">
                  {game.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-5 py-2.5 bg-slate-800/60 backdrop-blur-sm text-slate-200 text-base rounded-lg border border-slate-700/50 hover:border-orange-500/50 transition-all cursor-pointer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 右侧：辅助信息 */}
            <div className="space-y-6">
              {/* 输入方式 */}
              <div className="p-6 bg-slate-800/40 backdrop-blur-sm rounded-xl border border-slate-700/50">
                <div className="flex items-center gap-2 mb-4">
                  <Gamepad2 className="w-5 h-5 text-orange-400" />
                  <h3 className="text-white font-bold text-lg">支持的输入方式</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-4 bg-slate-800/60 rounded-lg border border-slate-700 hover:border-orange-500/50 transition-all cursor-pointer">
                    <Smartphone className="w-8 h-8 text-orange-400" />
                    <div>
                      <div className="text-white font-medium">遥控器</div>
                      <div className="text-sm text-slate-400">支持方向键操作</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-slate-800/60 rounded-lg border border-slate-700 hover:border-orange-500/50 transition-all cursor-pointer">
                    <Gamepad2 className="w-8 h-8 text-orange-400" />
                    <div>
                      <div className="text-white font-medium">游戏手柄</div>
                      <div className="text-sm text-slate-400">支持手柄摇杆</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 成就系统预览 */}
              <div className="p-6 bg-gradient-to-br from-orange-900/30 to-yellow-900/30 rounded-xl border border-orange-500/40">
                <div className="flex items-center gap-2 mb-3">
                  <Trophy className="w-6 h-6 text-yellow-500" />
                  <h3 className="text-white font-bold text-lg">可解锁成就</h3>
                </div>
                <div className="text-slate-300 mb-4">
                  完成游戏挑战，解锁 <span className="text-orange-400 font-bold text-xl">15+</span> 个精彩成就
                </div>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-12 h-12 bg-slate-800/60 rounded-lg flex items-center justify-center border border-slate-700">
                      <Trophy className="w-6 h-6 text-slate-600" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}