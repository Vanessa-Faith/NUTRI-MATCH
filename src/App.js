import React, { useState } from 'react';  // Main React import
import { Apple, Search, Sparkles, TrendingUp, Heart, Activity } from 'lucide-react'; // Icon imports
import { getRecommendations, healthTips } from './mockData'; // Mock data import

function App() {
  const [input, setInput] = useState('');  // User input state
  const [recommendations, setRecommendations] = useState([]);  // Recommendations state
  const [loading, setLoading] = useState(false); // Loading state
  const [showResults, setShowResults] = useState(false); // Show results state

  const handleSearch = (e) => {   // Search handler function // Simulates API call // Fetches recommendations based on user input
    e.preventDefault();           // Prevent default form submission
    if (!input.trim()) return;   // Do nothing if input is empty

    setLoading(true);         // Set loading state to true // Show loading spinner
    setShowResults(false);    // Hide previous results // Reset results view // Clear previous recommendations

    // Simulate API delay for realistic data fetching 
    setTimeout(() => {    // Simulated API call delay // Fetch recommendations // Update state with results
      const results = getRecommendations(input);  // Fetch recommendations based on input
      setRecommendations(results); // Update recommendations state
      setLoading(false);   // Set loading state to false // Hide loading spinner
      setShowResults(true); // Show results section
    }, 800); // 800ms delay to simulate network request
  };
  // Quick search options for user convenience
  const quickSearches = [
    'Tired and low energy',
    'Stress and anxiety',
    'Weight loss',
    'Muscle gain',
    'Better skin health'
  ];
  // Main component return
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Header */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Apple className="h-8 w-8 text-primary-600" />
              <span className="text-2xl font-bold text-primary-600">NutriMatch</span>
              <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full ml-2">Nutrition</span>
            </div>
            <div className="text-sm text-gray-600">
              Personalized Nutrition Guidance
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}  {/* Search and Features Section */}
      {!showResults && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Find Your Perfect <span className="text-primary-600">Nutrition Match</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Get personalized food recommendations based on your symptoms or health goals
            </p>

            {/* Search Form   // User input form for symptoms or health goals */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">  {/* Form submission handler */}
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}  // Update input state on change 
                  placeholder="Enter your symptom or health goal (e.g., 'tired and low energy')"
                  className="w-full px-6 py-4 pr-32 text-lg border-2 border-gray-300 rounded-full focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                />
                <button
                  type="submit"
                  disabled={loading}  // Disable button while loading
                  className="absolute right-2 top-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-full font-medium transition flex items-center space-x-2 disabled:opacity-50"
                >
                  {loading ? (  // Show loading spinner if loading
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                      <span>Searching...</span> {/* Loading state indicator */}
                    </>
                  ) : (
                    <>
                      <Search className="h-5 w-5" />
                      <span>Search</span>  {/* Default search button text */}
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Quick Searches */}
            <div className="mt-6">
              <p className="text-sm text-gray-600 mb-3">Try these popular searches:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {quickSearches.map((search, index) => (   // Quick search buttons
                  <button
                    key={index}
                    onClick={() => {      // On click, set input and trigger search
                      setInput(search);   // Set input to quick search term
                      setTimeout(() => {  // Delay to ensure state updates before search
                        handleSearch({ preventDefault: () => {} }); // Trigger search after setting input
                      }, 100);   // Delay duration
                    }}
                    className="px-4 py-2 bg-white border border-gray-300 rounded-full text-sm hover:border-primary-500 hover:bg-primary-50 transition"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-primary-600" /> {/* Icon for Personalized Recommendations */}
              </div>
              <h3 className="text-lg font-semibold mb-2">Personalized Recommendations</h3>
              <p className="text-gray-600">Get tailored nutrition advice based on your specific needs</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-blue-600" />   {/* Icon for Science-Based Recommendations */}
              </div>
              <h3 className="text-lg font-semibold mb-2">Science-Based</h3>
              <p className="text-gray-600">Recommendations backed by nutrition science and research</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-purple-600" />   {/* Icon for Track Progress */}
              </div>
              <h3 className="text-lg font-semibold mb-2">Track Progress</h3>
              <p className="text-gray-600">Monitor your wellness journey with easy-to-follow guidance</p>
            </div>
          </div>
        </div>
      )}

      {/* Results Section */}
      {showResults && (    // Displayed after search results are fetched
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back to Search */}
          <button
            onClick={() => {  // Reset to new search
              setShowResults(false);  // Hide results section
              setInput('');   // Clear input field
              setRecommendations([]);  // Clear recommendations
            }}
            className="mb-6 text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-2"
          >
            <span>←</span>
            <span>New Search</span>  {/* Button to initiate a new search */}
          </button>

          {/* Results Header */}
          <div className="bg-white rounded-lg p-6 shadow-md mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Recommendations for: <span className="text-primary-600">{input}</span>  {/* Display searched symptom or goal */}
            </h2>
            <p className="text-gray-600">
              Here are {recommendations.length} personalized nutrition recommendations to help you feel better
            </p>
          </div>

          {/* Recommendations Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {recommendations.map((rec, index) => (   // Map through recommendations and display each
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                <div className="h-48 overflow-hidden">
                  <img
                    src={rec.image}
                    alt={rec.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{rec.name}</h3>  {/* Recommendation name */}
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <Activity className="h-4 w-4" />
                      <span>{rec.calories} cal</span>  {/* Display calories */}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{rec.description}</p>
                  <div className="border-t pt-4">
                    <p className="text-xs font-semibold text-gray-700 mb-2">Key Ingredients:</p>
                    <div className="flex flex-wrap gap-1">
                      {rec.ingredients.slice(0, 3).map((ing, i) => (
                        <span key={i} className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Health Tips */}
          <div className="bg-white rounded-lg p-8 shadow-md">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
              <Sparkles className="h-6 w-6 text-primary-600" />
              <span>Daily Health Tips</span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {healthTips.map((tip, index) => (   // Map through health tips and display each
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 hover:bg-primary-50 transition">
                  <div className="text-3xl mb-2">{tip.icon}</div>
                  <h4 className="font-semibold text-gray-900 mb-1">{tip.title}</h4>
                  <p className="text-sm text-gray-600">{tip.tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              <strong>NutriMatch </strong> - This is a simplified version
            </p>
            <p className="text-sm">
              Built with React, TailwindCSS, and Lucide Icons
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default App;