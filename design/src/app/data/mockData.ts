export interface Game {
  id: string;
  name: string;
  category: string;
  type: '2D' | '3D';
  cover: string;
  icon: string; // 正方形游戏图标
  rating: number;
  players: number;
  description: string;
  tags: string[];
  hot?: boolean;
  new?: boolean;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  level: number;
  exp: number;
  gamesPlayed: number;
}

export interface CommunityPost {
  id: string;
  author: User;
  content: string;
  images?: string[];
  likes: number;
  comments: number;
  time: string;
}

export interface RankingItem {
  rank: number;
  user: User;
  score: number;
  gameName: string;
}

export const mockGames: Game[] = [
  {
    id: '1',
    name: '跑酷大冒险',
    category: '休闲',
    type: '3D',
    cover: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop',
    icon: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop',
    rating: 4.8,
    players: 123456,
    description: '经典的3D跑酷游戏，挑战你的反应速度',
    tags: ['休闲', '3D', '跑酷'],
    hot: true,
    new: false,
  },
  {
    id: '2',
    name: '糖果消消乐',
    category: '益智',
    type: '2D',
    cover: 'https://images.unsplash.com/photo-1579613832111-ac7dfcc7723f?w=400&h=300&fit=crop',
    icon: 'https://images.unsplash.com/photo-1579613832111-ac7dfcc7723f?w=400&h=400&fit=crop',
    rating: 4.6,
    players: 234567,
    description: '经典消除游戏，轻松益智',
    tags: ['益智', '2D', '消除'],
    hot: true,
    new: false,
  },
  {
    id: '3',
    name: '欢乐台球',
    category: '体育',
    type: '3D',
    cover: 'https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?w=400&h=300&fit=crop',
    icon: 'https://images.unsplash.com/photo-1626788215378-b99fffb0d42d?w=400&h=400&fit=crop',
    rating: 4.5,
    players: 98765,
    description: '真实物理引擎的台球游戏',
    tags: ['体育', '3D', '台球'],
    hot: false,
    new: true,
  },
  {
    id: '4',
    name: '方块俄罗斯',
    category: '休闲',
    type: '2D',
    cover: 'https://images.unsplash.com/photo-1605820889561-42f1262db8e5?w=400&h=300&fit=crop',
    icon: 'https://images.unsplash.com/photo-1691440599496-4ae4378799eb?w=400&h=400&fit=crop',
    rating: 4.7,
    players: 345678,
    description: '经典俄罗斯方块，永不过时',
    tags: ['休闲', '2D', '方块'],
    hot: true,
    new: false,
  },
  {
    id: '5',
    name: '飞机大战',
    category: '射击',
    type: '2D',
    cover: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=300&fit=crop',
    icon: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=400&fit=crop',
    rating: 4.4,
    players: 156789,
    description: '经典飞行射击游戏',
    tags: ['射击', '2D', '飞行'],
    hot: false,
    new: false,
  },
  {
    id: '6',
    name: '赛车狂飙',
    category: '竞速',
    type: '3D',
    cover: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=300&fit=crop',
    icon: 'https://images.unsplash.com/photo-1768671716964-7c1e510c8580?w=400&h=400&fit=crop',
    rating: 4.9,
    players: 456789,
    description: '激情竞速，挑战极限',
    tags: ['竞速', '3D', '赛车'],
    hot: true,
    new: true,
  },
  {
    id: '7',
    name: '钓鱼大师',
    category: '休闲',
    type: '3D',
    cover: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop',
    icon: 'https://images.unsplash.com/photo-1716449261812-402c64310bc9?w=400&h=400&fit=crop',
    rating: 4.3,
    players: 87654,
    description: '轻松休闲的钓鱼游戏',
    tags: ['休闲', '3D', '钓鱼'],
    hot: false,
    new: false,
  },
  {
    id: '8',
    name: '连连看',
    category: '益智',
    type: '2D',
    cover: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&h=300&fit=crop',
    icon: 'https://images.unsplash.com/photo-1769577063771-b83ebe4c4c13?w=400&h=400&fit=crop',
    rating: 4.5,
    players: 234567,
    description: '经典连连看，考验记忆力',
    tags: ['益智', '2D', '记忆'],
    hot: false,
    new: false,
  },
];

export const currentUser: User = {
  id: 'user1',
  name: '游戏玩家',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
  level: 25,
  exp: 8750,
  gamesPlayed: 156,
};

export const mockPosts: CommunityPost[] = [
  {
    id: '1',
    author: {
      id: 'user2',
      name: '小明',
      avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop',
      level: 30,
      exp: 10000,
      gamesPlayed: 200,
    },
    content: '刚刚在赛车狂飙中跑出了新纪录！太刺激了！',
    images: ['https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=600&h=400&fit=crop'],
    likes: 156,
    comments: 23,
    time: '10分钟前',
  },
  {
    id: '2',
    author: {
      id: 'user3',
      name: '游戏达人',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      level: 28,
      exp: 9500,
      gamesPlayed: 180,
    },
    content: '糖果消消乐第50关实在太难了，有没有大神分享攻略？',
    likes: 89,
    comments: 15,
    time: '1小时前',
  },
  {
    id: '3',
    author: {
      id: 'user4',
      name: '休闲玩家',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      level: 15,
      exp: 5000,
      gamesPlayed: 80,
    },
    content: '钓鱼大师这个游戏真的很放松，推荐给大家！',
    images: ['https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop'],
    likes: 234,
    comments: 45,
    time: '3小时前',
  },
];

export const mockRankings: RankingItem[] = [
  {
    rank: 1,
    user: {
      id: 'user5',
      name: '游戏之王',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      level: 50,
      exp: 25000,
      gamesPlayed: 500,
    },
    score: 999999,
    gameName: '赛车狂飙',
  },
  {
    rank: 2,
    user: {
      id: 'user6',
      name: '高手在民间',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
      level: 45,
      exp: 20000,
      gamesPlayed: 450,
    },
    score: 888888,
    gameName: '跑酷大冒险',
  },
  {
    rank: 3,
    user: {
      id: 'user7',
      name: '电竞选手',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      level: 42,
      exp: 18000,
      gamesPlayed: 400,
    },
    score: 777777,
    gameName: '飞机大战',
  },
  {
    rank: 4,
    user: currentUser,
    score: 666666,
    gameName: '糖果消消乐',
  },
  {
    rank: 5,
    user: {
      id: 'user8',
      name: '游戏大神',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop',
      level: 38,
      exp: 16000,
      gamesPlayed: 350,
    },
    score: 555555,
    gameName: '方块俄罗斯',
  },
];

export const categories = ['全部', '休闲', '益智', '竞速', '射击', '体育'];