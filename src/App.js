import React, { useState, useEffect } from 'react';

const DinnerDecisionTree = () => {
  const initialFoods = [
    { name: 'Chicken', emoji: '🐔', character: 'Sir Clucksworth', blurb: 'A noble knight of crispy excellence' },
    { name: 'Fish', emoji: '🐟', character: 'Captain Finley', blurb: 'Sailing the seven seasonings' },
    { name: 'Steak', emoji: '🥩', character: 'Baron Von Ribeye', blurb: 'Noble defender of juicy justice' },
    { name: 'Pizza', emoji: '🍕', character: 'Slice McToppings', blurb: 'Hero of the melted cheese galaxy' },
    { name: 'Salad', emoji: '🥗', character: 'Lady Leafington', blurb: 'Duchess of fresh and fabulous' },
    { name: 'Sushi', emoji: '🍣', character: 'Master Wasabi', blurb: 'Zen warrior of raw perfection' },
    { name: 'Burger', emoji: '🍔', character: 'General Grillmaster', blurb: 'Strategic commander of flame warfare' },
    { name: 'Sandwiches', emoji: '🥪', character: 'Earl of Layers', blurb: 'Master architect of stacked goodness' }
  ];

  const [availableFoods, setAvailableFoods] = useState([...initialFoods]);
  const [winCounts, setWinCounts] = useState({});
  const [historicalCounts, setHistoricalCounts] = useState({});
  const [currentPair, setCurrentPair] = useState([]);
  const [winner, setWinner] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showRecipes, setShowRecipes] = useState(false);
  const [showRestaurants, setShowRestaurants] = useState(false);
  const [userZipCode, setUserZipCode] = useState('37027');
  const [recipes, setRecipes] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const counts = {};
    const historical = {};
    initialFoods.forEach(food => {
      counts[food.name] = 0;
      historical[food.name] = 0;
    });
    setWinCounts(counts);
    setHistoricalCounts(historical);
  }, []);

  const generateChallenger = (foods, champion) => {
    const availableChallengers = foods.filter(food => food.name !== champion.name);
    if (availableChallengers.length === 0) return null;
    return availableChallengers[Math.floor(Math.random() * availableChallengers.length)];
  };

  const startGame = () => {
    const counts = {};
    initialFoods.forEach(food => counts[food.name] = 0);
    setWinCounts(counts);
    setAvailableFoods([...initialFoods]);
    setWinner(null);
    setGameStarted(true);
    setShowHistory(false);
    setShowRecipes(false);
    setShowRestaurants(false);
    
    const shuffled = [...initialFoods].sort(() => Math.random() - 0.5);
    setCurrentPair([shuffled[0], shuffled[1]]);
  };

  const returnToMainMenu = () => {
    setGameStarted(false);
    setShowHistory(false);
    setShowRecipes(false);
    setShowRestaurants(false);
    setWinner(null);
    setCurrentPair([]);
  };

  const chooseFood = (chosenFood) => {
    const otherFood = currentPair.find(food => food.name !== chosenFood.name);
    
    const newWinCounts = {
      ...winCounts,
      [chosenFood.name]: winCounts[chosenFood.name] + 1
    };
    setWinCounts(newWinCounts);

    const newAvailableFoods = availableFoods.filter(food => food.name !== otherFood.name);
    setAvailableFoods(newAvailableFoods);

    if (newWinCounts[chosenFood.name] >= 5 || newAvailableFoods.length === 1) {
      setWinner(chosenFood);
      setHistoricalCounts(prev => ({
        ...prev,
        [chosenFood.name]: prev[chosenFood.name] + 1
      }));
      setCurrentPair([]);
      return;
    }

    const challenger = generateChallenger(newAvailableFoods, chosenFood);
    if (challenger) {
      setCurrentPair([chosenFood, challenger]);
    }
  };

  const forceFinalDecision = () => {
    if (availableFoods.length > 0) {
      const maxWins = Math.max(...availableFoods.map(food => winCounts[food.name]));
      const topFoods = availableFoods.filter(food => winCounts[food.name] === maxWins);
      const finalChoice = topFoods[Math.floor(Math.random() * topFoods.length)];
      setWinner(finalChoice);
      setHistoricalCounts(prev => ({
        ...prev,
        [finalChoice.name]: prev[finalChoice.name] + 1
      }));
      setCurrentPair([]);
    }
  };

  const searchRecipes = (foodName) => {
    setLoading(true);
    setShowRecipes(true);
    
    // Mock recipe data for demo
    const mockRecipes = [
      {
        name: `Delicious ${foodName} Recipe`,
        image: 'https://via.placeholder.com/150x150/4CAF50/white?text=Recipe1',
        instructions: 'A fantastic recipe with amazing flavors and easy preparation...',
        category: foodName,
        area: 'International'
      },
      {
        name: `Gourmet ${foodName} Dish`,
        image: 'https://via.placeholder.com/150x150/2196F3/white?text=Recipe2',
        instructions: 'Professional chef-style preparation with premium ingredients...',
        category: foodName,
        area: 'French'
      },
      {
        name: `Quick ${foodName} Meal`,
        image: 'https://via.placeholder.com/150x150/FF9800/white?text=Recipe3',
        instructions: 'Perfect for busy weeknight dinners, ready in 30 minutes...',
        category: foodName,
        area: 'American'
      }
    ];
    
    setTimeout(() => {
      setRecipes(mockRecipes);
      setLoading(false);
    }, 1000);
  };

  const searchRestaurants = (foodName, zipCode) => {
    setLoading(true);
    setShowRestaurants(true);
    
    const mockRestaurants = [
      {
        name: `${foodName} Palace`,
        rating: 4.5,
        distance: '2.3 miles',
        priceLevel: '$$',
        phone: '(555) 123-4567'
      },
      {
        name: `The Golden ${foodName}`,
        rating: 4.2,
        distance: '5.8 miles',
        priceLevel: '$$$',
        phone: '(555) 234-5678'
      },
      {
        name: `${foodName} Junction`,
        rating: 4.0,
        distance: '8.1 miles',
        priceLevel: '$',
        phone: '(555) 345-6789'
      }
    ];
    
    setTimeout(() => {
      setRestaurants(mockRestaurants);
      setLoading(false);
    }, 1000);
  };

  const getCharacterImage = (food) => {
    const borderColors = {
      'Chicken': 'border-yellow-300',
      'Salad': 'border-green-300',
      'Sushi': 'border-green-300',
      'Burger': 'border-yellow-300',
      'Steak': 'border-red-300',
      'Fish': 'border-blue-300',
      'Sandwiches': 'border-orange-300',
      'Pizza': 'border-red-300'
    };

    return (
      <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${borderColors[food.name]} shadow-lg bg-gradient-to-br from-white/20 to-white/10`}>
        <div className="text-2xl">{food.emoji}</div>
      </div>
    );
  };

  const getWinnerImage = (food) => {
    return <div className="text-6xl mb-4">{food.emoji}</div>;
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-6 text-center max-w-sm w-full border border-white/20">
          <div className="text-6xl mb-4">🌌</div>
          <h1 className="text-2xl font-bold text-white mb-4">
            Oracle of Dinner
          </h1>
          <p className="text-purple-100 mb-6 text-sm">
            Let the universe guide your meal choice through peaceful contemplation...
          </p>
          <div className="space-y-3">
            <button
              onClick={startGame}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg text-sm"
            >
              ✨ Begin Journey ✨
            </button>
            <button
              onClick={() => setShowHistory(true)}
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-300 shadow-lg text-sm"
            >
              🌟 View Cosmic History 🌟
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showRecipes) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-6 text-center max-w-sm w-full border border-white/20">
          <div className="text-3xl mb-4">🍳✨</div>
          <h1 className="text-xl font-bold text-white mb-4">
            {winner?.character} Recipes
          </h1>
          
          {loading ? (
            <div className="text-purple-100 mb-6">
              <div className="text-2xl mb-2">🔄</div>
              <p>Searching for delicious recipes...</p>
            </div>
          ) : recipes.length > 0 ? (
            <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
              {recipes.map((recipe, index) => (
                <div key={index} className="bg-white/5 backdrop-blur rounded-xl border border-white/10 p-3 text-left">
                  <div className="flex space-x-3">
                    <img src={recipe.image} alt={recipe.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-sm">{recipe.name}</h3>
                      <p className="text-purple-200 text-xs mt-1">{recipe.category} • {recipe.area}</p>
                      <p className="text-purple-100 text-xs mt-1">{recipe.instructions}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-purple-100 mb-6">
              <p>No recipes found. Try a different search!</p>
            </div>
          )}
          
          <div className="space-y-3">
            <button
              onClick={() => setShowRecipes(false)}
              className="w-full bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-300 shadow-lg text-sm"
            >
              ← Back to Oracle
            </button>
            <button
              onClick={returnToMainMenu}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-2 px-4 rounded-2xl transition-all duration-300 shadow-lg text-sm"
            >
              🌌 New Journey
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showRestaurants) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-6 text-center max-w-sm w-full border border-white/20">
          <div className="text-3xl mb-4">🏪✨</div>
          <h1 className="text-xl font-bold text-white mb-4">
            {winner?.name} Restaurants Near {userZipCode}
          </h1>
          
          {loading ? (
            <div className="text-purple-100 mb-6">
              <div className="text-2xl mb-2">📍</div>
              <p>Finding restaurants near you...</p>
            </div>
          ) : restaurants.length > 0 ? (
            <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
              {restaurants.map((restaurant, index) => (
                <div key={index} className="bg-white/5 backdrop-blur rounded-xl border border-white/10 p-3 text-left">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-sm">{restaurant.name}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-yellow-400 text-xs">⭐ {restaurant.rating}</span>
                        <span className="text-purple-200 text-xs">{restaurant.priceLevel}</span>
                      </div>
                      <p className="text-purple-100 text-xs mt-1">{restaurant.distance}</p>
                      <p className="text-blue-300 text-xs mt-1">{restaurant.phone}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-purple-100 mb-6">
              <p>No restaurants found in this area.</p>
            </div>
          )}
          
          <div className="space-y-3">
            <div className="flex space-x-2">
              <input
                type="text"
                value={userZipCode}
                onChange={(e) => setUserZipCode(e.target.value)}
                placeholder="Enter zip code"
                className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-200 text-sm"
              />
              <button
                onClick={() => searchRestaurants(winner?.name, userZipCode)}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl text-sm font-semibold"
              >
                🔍
              </button>
            </div>
            <button
              onClick={() => setShowRestaurants(false)}
              className="w-full bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-300 shadow-lg text-sm"
            >
              ← Back to Oracle
            </button>
            <button
              onClick={returnToMainMenu}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-2 px-4 rounded-2xl transition-all duration-300 shadow-lg text-sm"
            >
              🌌 New Journey
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showHistory) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-6 text-center max-w-sm w-full border border-white/20">
          <div className="text-3xl mb-4">📊✨</div>
          <h1 className="text-xl font-bold text-white mb-6">
            Cosmic Decision Archive
          </h1>
          <div className="space-y-2 mb-6 max-h-64 overflow-y-auto">
            {initialFoods.map(food => (
              <div key={food.name} className="flex justify-between items-center p-2 bg-white/5 backdrop-blur rounded-xl border border-white/10">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{food.emoji}</span>
                  <div className="text-left">
                    <div className="text-white font-medium text-xs">{food.character}</div>
                    <div className="text-purple-200 text-xs">{food.name}</div>
                  </div>
                </div>
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  {historicalCounts[food.name]}
                </span>
              </div>
            ))}
          </div>
          <div className="space-y-3">
            <button
              onClick={startGame}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg text-sm"
            >
              🌌 New Cosmic Journey 🌌
            </button>
            <button
              onClick={() => setShowHistory(false)}
              className="w-full bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-semibold py-2 px-4 rounded-2xl transition-all duration-300 shadow-lg text-sm"
            >
              ← Return to Oracle
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (winner) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-6 text-center max-w-sm w-full border border-white/20">
          <div className="text-3xl mb-4">🎉✨</div>
          <h1 className="text-2xl font-bold text-white mb-4">
            The Oracle Has Spoken
          </h1>
          {getWinnerImage(winner)}
          <h2 className="text-xl font-semibold text-white mb-2">
            {winner.character}
          </h2>
          <p className="text-purple-200 text-sm mb-2 italic">
            "{winner.blurb}"
          </p>
          <p className="text-purple-100 mb-6 text-sm">
            Your destiny awaits with {winner.name}!
          </p>
          <div className="space-y-3">
            <button
              onClick={() => searchRecipes(winner.name)}
              className="w-full bg-gradient-to-r from-purple-600/70 to-indigo-600/70 hover:from-purple-500/80 hover:to-indigo-500/80 backdrop-blur border border-white/30 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg text-sm"
            >
              🍳 Cook with {winner.character} 🍳
            </button>
            <button
              onClick={() => searchRestaurants(winner.name, userZipCode)}
              className="w-full bg-gradient-to-r from-pink-600/70 to-purple-600/70 hover:from-pink-500/80 hover:to-purple-500/80 backdrop-blur border border-white/30 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg text-sm"
            >
              🏪 Find {winner.name} Restaurants 🏪
            </button>
            <button
              onClick={returnToMainMenu}
              className="w-full bg-gradient-to-r from-indigo-500/60 to-purple-500/60 hover:from-indigo-400/70 hover:to-purple-400/70 backdrop-blur border border-white/20 text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg text-sm"
            >
              🌌 Journey Again 🌌
            </button>
            <button
              onClick={() => setShowHistory(true)}
              className="w-full bg-gradient-to-r from-blue-500/50 to-cyan-500/50 hover:from-blue-400/60 hover:to-cyan-400/60 backdrop-blur border border-white/20 text-white font-semibold py-2 px-4 rounded-2xl transition-all duration-300 shadow-lg text-sm"
            >
              🌟 View Archive 🌟
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-6 text-center max-w-sm w-full border border-white/20">
        <div className="text-3xl mb-4">🌠</div>
        <h1 className="text-lg font-bold text-white mb-6">
          Choose Your Champion, Seeker
        </h1>
        
        <div className="space-y-4 mb-6">
          {currentPair.map((food, index) => (
            <button
              key={food.name}
              onClick={() => chooseFood(food)}
              className="w-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur border border-white/20 hover:from-purple-400/30 hover:to-pink-400/30 text-white font-semibold py-4 px-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <div className="flex items-center justify-center space-x-4">
                {getCharacterImage(food)}
                <span className="text-xl font-bold">{food.name}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="mb-6">
          <p className="text-purple-100 text-xs mb-2">
            ✨ {availableFoods.length} champions remain ✨
          </p>
        </div>

        <div className="space-y-2">
          <button
            onClick={startGame}
            className="w-full bg-gradient-to-r from-gray-500/20 to-gray-600/20 backdrop-blur border border-white/20 hover:from-gray-400/30 hover:to-gray-500/30 text-white font-semibold py-2 px-4 rounded-2xl transition-all duration-300 shadow-lg text-xs"
          >
            🔄 Reset Journey
          </button>
          <button
            onClick={forceFinalDecision}
            className="w-full bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur border border-white/20 hover:from-orange-400/30 hover:to-red-400/30 text-white font-semibold py-2 px-4 rounded-2xl transition-all duration-300 shadow-lg text-xs"
          >
            ⚡ Instant Revelation
          </button>
          <button
            onClick={() => setShowHistory(true)}
            className="w-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur border border-white/20 hover:from-blue-400/30 hover:to-cyan-400/30 text-white font-semibold py-2 px-4 rounded-2xl transition-all duration-300 shadow-lg text-xs"
          >
            🌟 Archive
          </button>
        </div>
      </div>
    </div>
  );
};

export default DinnerDecisionTree;
