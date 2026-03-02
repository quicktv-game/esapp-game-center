import { Heart, MessageCircle, Send } from 'lucide-react';
import { mockPosts } from '../data/mockData';
import { Bell, Gift, Clock, Settings } from 'lucide-react';
import { useState } from 'react';

export default function Community() {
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

      {/* 标题和发布按钮 */}
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-white">游戏社区</h2>
        <button className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2">
          <Send className="w-4 h-4" />
          发布动态
        </button>
      </div>

      {/* 分类标签 */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {['最新', '热门', '精华', '关注'].map((tab) => (
          <button
            key={tab}
            className="px-4 py-2 bg-slate-800/50 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg whitespace-nowrap transition-colors"
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 动态列表 */}
      <div className="space-y-4">
        {mockPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

function PostCard({ post }: { post: any }) {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-5 space-y-3 hover:border-slate-600/50 transition-colors">
      {/* 用户信息 */}
      <div className="flex items-center gap-3">
        <img
          src={post.author.avatar}
          alt={post.author.name}
          className="w-11 h-11 rounded-full object-cover ring-2 ring-slate-700"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h4 className="text-white font-semibold">{post.author.name}</h4>
            <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs rounded">
              Lv.{post.author.level}
            </span>
          </div>
          <p className="text-slate-400 text-sm">{post.time}</p>
        </div>
      </div>

      {/* 动态内容 */}
      <p className="text-slate-200 leading-relaxed line-clamp-2">{post.content}</p>

      {/* 图片 */}
      {post.images && post.images.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {post.images.slice(0, 3).map((image, index) => (
            <div
              key={index}
              className="aspect-square rounded-lg overflow-hidden"
            >
              <img
                src={image}
                alt="post"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      )}

      {/* 互动按钮 */}
      <div className="flex items-center gap-6 pt-2 border-t border-slate-700/50">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 transition-colors ${
            isLiked ? 'text-orange-500' : 'text-slate-400 hover:text-orange-500'
          }`}
        >
          <Heart className={`w-5 h-5 ${isLiked ? 'fill-orange-500' : ''}`} />
          <span>{likes}</span>
        </button>
        <button className="flex items-center gap-2 text-slate-400 hover:text-yellow-400 transition-colors">
          <MessageCircle className="w-5 h-5" />
          <span>{post.comments}</span>
        </button>
      </div>
    </div>
  );
}