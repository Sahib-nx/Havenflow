import React, { useState } from 'react';
import { 
  Copy,
  Search,
  Grid,
  List,
  Check,
} from 'lucide-react';

const Themes = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [copiedItem, setCopiedItem] = useState(null);

  const themes = [
    // Peachy & Warm Collection
    {
      id: 1,
      name: 'Peachy Dreams',
      category: 'warm',
      colors: ['#FFB5A7', '#FCD5CE', '#F8EDEB', '#F9DCC4', '#FEC89A'],
      gradient: 'linear-gradient(135deg, #FFB5A7, #FCD5CE, #F8EDEB)',
      author: 'PeachyVibes'
    },
    {
      id: 2,
      name: 'Peach Cobbler',
      category: 'warm',
      colors: ['#FFCDB2', '#FFB3C6', '#FB8500', '#FFB700', '#8ECAE6'],
      gradient: 'linear-gradient(90deg, #FFCDB2, #FB8500, #8ECAE6)',
      author: 'SweetTreats'
    },
    {
      id: 3,
      name: 'Peach Sunset',
      category: 'warm',
      colors: ['#FFE5B4', '#FFCCCB', '#FFA07A', '#FA8072', '#F0E68C'],
      gradient: 'linear-gradient(135deg, #FFE5B4, #FFA07A, #FA8072)',
      author: 'SunsetLover'
    },
    {
      id: 4,
      name: 'Tropical Peach',
      category: 'warm',
      colors: ['#FFE0B2', '#FFCC80', '#FFB74D', '#FFA726', '#FF9800'],
      gradient: 'linear-gradient(90deg, #FFE0B2, #FFB74D, #FF9800)',
      author: 'TropicalVibes'
    },
    {
      id: 5,
      name: 'Velvet Peach',
      category: 'warm',
      colors: ['#FFEEE6', '#FFD6CC', '#FFBFA3', '#FFA885', '#FF9166'],
      gradient: 'linear-gradient(135deg, #FFEEE6, #FFA885)',
      author: 'VelvetTouch'
    },
    {
      id: 6,
      name: 'Rose Gold Blush',
      category: 'warm',
      colors: ['#F8E8E7', '#F4C2C2', '#EAA4A4', '#E08686', '#D66868'],
      gradient: 'linear-gradient(120deg, #F8E8E7, #E08686)',
      author: 'RoseGoldStudio'
    },

    // Energy & Electric Collection
    {
      id: 7,
      name: 'Electric Energy',
      category: 'energy',
      colors: ['#FF006E', '#FB5607', '#FFBE0B', '#8338EC', '#3A86FF'],
      gradient: 'linear-gradient(45deg, #FF006E, #FFBE0B, #8338EC)',
      author: 'PowerDesign'
    },
    {
      id: 8,
      name: 'Electric Storm',
      category: 'energy',
      colors: ['#7209B7', '#A663CC', '#4CC9F0', '#7209B7', '#F72585'],
      gradient: 'linear-gradient(45deg, #7209B7, #4CC9F0, #F72585)',
      author: 'StormChaser'
    },
    {
      id: 9,
      name: 'Power Surge',
      category: 'energy',
      colors: ['#FF4081', '#FF6EC7', '#C77DFF', '#9BF6FF', '#A8DADC'],
      gradient: 'linear-gradient(135deg, #FF4081, #C77DFF, #9BF6FF)',
      author: 'EnergyFlow'
    },
    {
      id: 10,
      name: 'Quantum Leap',
      category: 'energy',
      colors: ['#00F5FF', '#1E90FF', '#4169E1', '#8A2BE2', '#DA70D6'],
      gradient: 'radial-gradient(circle, #00F5FF, #8A2BE2)',
      author: 'QuantumDesign'
    },
    {
      id: 11,
      name: 'Cosmic Storm',
      category: 'energy',
      colors: ['#000080', '#4B0082', '#8B008B', '#FF1493', '#FFD700'],
      gradient: 'conic-gradient(from 45deg, #000080, #FF1493, #FFD700)',
      author: 'CosmicEnergy'
    },
    {
      id: 12,
      name: 'Lightning Strike',
      category: 'energy',
      colors: ['#1A1A2E', '#16213E', '#0F3460', '#E94560', '#F5F5F5'],
      gradient: 'linear-gradient(90deg, #1A1A2E, #E94560, #F5F5F5)',
      author: 'ThunderBolt'
    },
    {
      id: 13,
      name: 'Neon Pulse',
      category: 'energy',
      colors: ['#0D7377', '#14A085', '#A2D5AB', '#FFC947', '#FF6B35'],
      gradient: 'linear-gradient(135deg, #0D7377, #A2D5AB, #FF6B35)',
      author: 'NeonLights'
    },

    // Motivation & Success Collection
    {
      id: 14,
      name: 'Motivation Burst',
      category: 'motivation',
      colors: ['#F72585', '#B5179E', '#7209B7', '#480CA8', '#3A0CA3'],
      gradient: 'linear-gradient(90deg, #F72585, #7209B7, #3A0CA3)',
      author: 'MotivateMe'
    },
    {
      id: 15,
      name: 'Sunrise Motivation',
      category: 'motivation',
      colors: ['#FF9500', '#FF5722', '#E91E63', '#9C27B0', '#673AB7'],
      gradient: 'linear-gradient(135deg, #FF9500, #E91E63, #673AB7)',
      author: 'DawnBreaker'
    },
    {
      id: 16,
      name: 'Success Drive',
      category: 'motivation',
      colors: ['#06FFA5', '#4D96FF', '#9B59B6', '#E74C3C', '#F39C12'],
      gradient: 'linear-gradient(135deg, #06FFA5, #4D96FF, #9B59B6)',
      author: 'AchieveMore'
    },
    {
      id: 17,
      name: 'Champion Spirit',
      category: 'motivation',
      colors: ['#FFD700', '#FF8C00', '#DC143C', '#8B0000', '#2F4F4F'],
      gradient: 'linear-gradient(90deg, #FFD700, #DC143C, #2F4F4F)',
      author: 'WinnerCircle'
    },
    {
      id: 18,
      name: 'Unstoppable Force',
      category: 'motivation',
      colors: ['#FF1744', '#FF5722', '#FF9800', '#FFC107', '#4CAF50'],
      gradient: 'linear-gradient(120deg, #FF1744, #FF9800, #4CAF50)',
      author: 'Unstoppable'
    },
    {
      id: 19,
      name: 'Phoenix Rising',
      category: 'motivation',
      colors: ['#FF4500', '#FF6347', '#FF7F50', '#FFA500', '#FFD700'],
      gradient: 'radial-gradient(circle, #FF4500, #FFD700)',
      author: 'RiseUp'
    },
    {
      id: 20,
      name: 'Victory March',
      category: 'motivation',
      colors: ['#228B22', '#32CD32', '#ADFF2F', '#FFFF00', '#FFD700'],
      gradient: 'linear-gradient(90deg, #228B22, #FFFF00, #FFD700)',
      author: 'Champion'
    },
    {
      id: 21,
      name: 'Breakthrough',
      category: 'motivation',
      colors: ['#E74C3C', '#F39C12', '#F1C40F', '#2ECC71', '#3498DB'],
      gradient: 'linear-gradient(45deg, #E74C3C, #F1C40F, #3498DB)',
      author: 'Innovation'
    },

    // Otherworldly & Mystical Collection
    {
      id: 22,
      name: 'Mystic Galaxy',
      category: 'otherworld',
      colors: ['#240046', '#3C096C', '#5A189A', '#7B2CBF', '#9D4EDD'],
      gradient: 'linear-gradient(180deg, #240046, #9D4EDD)',
      author: 'CosmicArt'
    },
    {
      id: 23,
      name: 'Neon Tokyo',
      category: 'otherworld',
      colors: ['#FF073A', '#FF6B35', '#F7931E', '#FFD23F', '#39FF14'],
      gradient: 'linear-gradient(45deg, #FF073A, #FFD23F, #39FF14)',
      author: 'CyberPunk'
    },
    {
      id: 24,
      name: 'Alien Landscape',
      category: 'otherworld',
      colors: ['#0D1B2A', '#415A77', '#778DA9', '#E0E1DD', '#1B263B'],
      gradient: 'linear-gradient(180deg, #0D1B2A, #778DA9, #E0E1DD)',
      author: 'SpaceExplorer'
    },
    {
      id: 25,
      name: 'Crystal Cave',
      category: 'otherworld',
      colors: ['#264653', '#2A9D8F', '#E9C46A', '#F4A261', '#E76F51'],
      gradient: 'linear-gradient(120deg, #264653, #2A9D8F, #E9C46A)',
      author: 'CrystalMiner'
    },
    {
      id: 26,
      name: 'Cyber Renaissance',
      category: 'otherworld',
      colors: ['#0A0A0A', '#FF2A6D', '#05D9E8', '#D1F7FF', '#FFFFFF'],
      gradient: 'linear-gradient(45deg, #0A0A0A, #FF2A6D, #05D9E8)',
      author: 'FutureVision'
    },
    {
      id: 27,
      name: 'Ethereal Mist',
      category: 'otherworld',
      colors: ['#E8F4FD', '#B8E0D2', '#D6EAF8', '#FADBD8', '#F8F9FA'],
      gradient: 'linear-gradient(180deg, #E8F4FD, #B8E0D2, #FADBD8)',
      author: 'MistWalker'
    },
    {
      id: 28,
      name: 'Dragon Fire',
      category: 'otherworld',
      colors: ['#8B0000', '#DC143C', '#FF6347', '#FFA500', '#FFD700'],
      gradient: 'linear-gradient(45deg, #8B0000, #FF6347, #FFD700)',
      author: 'DragonKeeper'
    },
    {
      id: 29,
      name: 'Interdimensional',
      category: 'otherworld',
      colors: ['#1A0033', '#4B0082', '#6A0DAD', '#8B008B', '#DA70D6'],
      gradient: 'conic-gradient(from 0deg, #1A0033, #6A0DAD, #DA70D6)',
      author: 'DimensionHopper'
    },
    {
      id: 30,
      name: 'Aurora Borealis',
      category: 'otherworld',
      colors: ['#001122', '#003366', '#006644', '#00AA88', '#00FFBB'],
      gradient: 'linear-gradient(90deg, #001122, #00AA88, #00FFBB)',
      author: 'AuroraWatcher'
    },
    {
      id: 31,
      name: 'Dream Walker',
      category: 'otherworld',
      colors: ['#E6E6FA', '#DDA0DD', '#DA70D6', '#BA55D3', '#9370DB'],
      gradient: 'linear-gradient(180deg, #E6E6FA, #9370DB)',
      author: 'DreamWeaver'
    },
    {
      id: 32,
      name: 'Void Portal',
      category: 'otherworld',
      colors: ['#000000', '#1A0033', '#330066', '#4D0080', '#6600CC'],
      gradient: 'radial-gradient(circle, #000000, #6600CC)',
      author: 'VoidMaster'
    },

    // Nature Collection
    {
      id: 33,
      name: 'Coral Reef Whisper',
      category: 'nature',
      colors: ['#FF7F7F', '#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9'],
      gradient: 'linear-gradient(120deg, #FF7F7F, #BAFFC9)',
      author: 'OceanVibes'
    },
    {
      id: 34,
      name: 'Blossom Season',
      category: 'nature',
      colors: ['#FFE5F1', '#FFC2E7', '#FF9EDF', '#FF7BD7', '#FF57CF'],
      gradient: 'linear-gradient(90deg, #FFE5F1, #FF7BD7)',
      author: 'BloomDesign'
    },
    {
      id: 35,
      name: 'Moonlit Garden',
      category: 'nature',
      colors: ['#2E3440', '#3B4252', '#434C5E', '#4C566A', '#D8DEE9'],
      gradient: 'linear-gradient(180deg, #2E3440, #D8DEE9)',
      author: 'MoonGardener'
    },
    {
      id: 36,
      name: 'Forest Depth',
      category: 'nature',
      colors: ['#1B4332', '#2D5016', '#40916C', '#52B788', '#74C69D'],
      gradient: 'linear-gradient(135deg, #1B4332, #52B788)',
      author: 'ForestKeeper'
    },
    {
      id: 37,
      name: 'Ocean Breeze',
      category: 'cool',
      colors: ['#0077BE', '#00A8E8', '#007EA7', '#003459', '#00171F'],
      gradient: 'linear-gradient(90deg, #0077BE, #00A8E8, #003459)',
      author: 'OceanWaves'
    },
    {
      id: 38,
      name: 'Arctic Dreams',
      category: 'cool',
      colors: ['#E8F4FD', '#B8E0D2', '#95D5B2', '#74C69D', '#52B788'],
      gradient: 'linear-gradient(180deg, #E8F4FD, #52B788)',
      author: 'IceDesigner'
    },

    // Bright & Vibrant Collection
    {
      id: 39,
      name: 'Rainbow Explosion',
      category: 'bright',
      colors: ['#FF0080', '#FF8000', '#FFFF00', '#80FF00', '#0080FF'],
      gradient: 'conic-gradient(from 0deg, #FF0080, #FF8000, #FFFF00, #80FF00, #0080FF)',
      author: 'RainbowMaker'
    },
    {
      id: 40,
      name: 'Neon Dreams',
      category: 'bright',
      colors: ['#FF1493', '#00BFFF', '#32CD32', '#FFD700', '#FF69B4'],
      gradient: 'linear-gradient(45deg, #FF1493, #00BFFF, #32CD32)',
      author: 'NeonDreamer'
    },
    {
      id: 41,
      name: 'Festival Lights',
      category: 'bright',
      colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'],
      gradient: 'linear-gradient(120deg, #FF6B6B, #4ECDC4, #FFEAA7)',
      author: 'FestivalVibes'
    },

    // Monochrome Collection
    {
      id: 42,
      name: 'Minimal Dark',
      category: 'monochrome',
      colors: ['#2C3E50', '#34495E', '#95A5A6', '#BDC3C7', '#ECF0F1'],
      gradient: 'linear-gradient(180deg, #2C3E50, #ECF0F1)',
      author: 'MinimalCo'
    },
    {
      id: 43,
      name: 'Silver Elegance',
      category: 'monochrome',
      colors: ['#2C2C2C', '#3F3F3F', '#7F7F7F', '#B3B3B3', '#E6E6E6'],
      gradient: 'linear-gradient(135deg, #2C2C2C, #E6E6E6)',
      author: 'SilverDesign'
    },
    {
      id: 44,
      name: 'Carbon Fiber',
      category: 'monochrome',
      colors: ['#0A0A0A', '#1A1A1A', '#2D2D2D', '#404040', '#666666'],
      gradient: 'linear-gradient(90deg, #0A0A0A, #666666)',
      author: 'CarbonCraft'
    }
  ];

  const categories = ['all', 'nature', 'warm', 'cool', 'monochrome', 'bright', 'energy', 'motivation', 'otherworld'];

  const filteredThemes = themes.filter(theme => {
    const matchesSearch = theme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         theme.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || theme.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const copyToClipboard = async (text, itemId = null) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedItem(itemId);
      setTimeout(() => setCopiedItem(null), 1500);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const copyAllColors = (colors, themeId) => {
    const colorString = colors.join(', ');
    copyToClipboard(colorString, `theme-${themeId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Color <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Universe</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover breathtaking color palettes that inspire creativity and spark imagination
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4 md:space-y-0 md:flex md:items-center md:justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search themes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 w-full md:w-80 border border-gray-300 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent shadow-sm"
            />
          </div>

          <div className="flex items-center space-x-4">
            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent shadow-sm"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>

            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2 bg-white rounded-xl p-1 border border-gray-200 shadow-sm">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === 'grid' ? 'bg-violet-100 text-violet-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === 'list' ? 'bg-violet-100 text-violet-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Themes Grid/List */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {filteredThemes.map((theme) => (
            <div
              key={theme.id}
              className="group cursor-pointer transform transition-all duration-300 hover:scale-105"
            >
              <div className={`bg-white rounded-2xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-300 border border-gray-100 ${
                viewMode === 'list' ? 'flex' : ''
              }`}>
                <div 
                  className={`relative ${
                    viewMode === 'list' ? 'w-48 h-32' : 'h-40'
                  }`}
                  style={{ background: theme.gradient }}
                >
                  {/* Copy All Colors Button */}
                  <button 
                    onClick={() => copyAllColors(theme.colors, theme.id)}
                    className={`absolute top-3 right-3 w-9 h-9 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100 ${
                      copiedItem === `theme-${theme.id}` 
                        ? 'bg-green-500/90 shadow-lg' 
                        : 'bg-white/20 hover:bg-white/30'
                    }`}
                    title={copiedItem === `theme-${theme.id}` ? "Copied!" : "Copy all colors"}
                  >
                    {copiedItem === `theme-${theme.id}` ? (
                      <Check className="w-4 h-4 text-white" />
                    ) : (
                      <Copy className="w-4 h-4 text-white" />
                    )}
                  </button>
                </div>
                
                <div className="p-5 flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{theme.name}</h3>
                      <p className="text-sm text-gray-500">by {theme.author}</p>
                    </div>
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                      theme.category === 'energy' ? 'bg-yellow-100 text-yellow-700' :
                      theme.category === 'motivation' ? 'bg-red-100 text-red-700' :
                      theme.category === 'otherworld' ? 'bg-purple-100 text-purple-700' :
                      theme.category === 'warm' ? 'bg-orange-100 text-orange-700' :
                      theme.category === 'cool' ? 'bg-blue-100 text-blue-700' :
                      theme.category === 'bright' ? 'bg-pink-100 text-pink-700' :
                      theme.category === 'monochrome' ? 'bg-gray-100 text-gray-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {theme.category}
                    </span>
                  </div>
                  
                  <div className="flex space-x-2">
                    {theme.colors.map((color, i) => (
                      <div
                        key={i}
                        className="relative group/color"
                      >
                        <button
                          className={`w-10 h-10 rounded-full border-2 cursor-pointer transition-all duration-200 hover:scale-125 shadow-sm ${
                            copiedItem === `color-${theme.id}-${i}` 
                              ? 'border-green-400 bg-green-50 shadow-green-200' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                          style={{ backgroundColor: copiedItem === `color-${theme.id}-${i}` ? '#10b981' : color }}
                          onClick={() => copyToClipboard(color, `color-${theme.id}-${i}`)}
                        >
                          {copiedItem === `color-${theme.id}-${i}` && (
                            <Check className="w-5 h-5 text-white mx-auto drop-shadow-lg" />
                          )}
                        </button>
                        
                        {/* Hover tooltip */}
                        <div className={`absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs px-2 py-1 rounded transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10 ${
                          copiedItem === `color-${theme.id}-${i}` 
                            ? 'bg-green-600 text-white opacity-100' 
                            : 'bg-gray-800 text-white opacity-0 group-hover/color:opacity-100'
                        }`}>
                          {copiedItem === `color-${theme.id}-${i}` ? 'Copied!' : color}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredThemes.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">No themes found</h3>
            <p className="text-gray-600 text-lg">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Themes;