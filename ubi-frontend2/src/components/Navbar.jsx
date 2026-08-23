import { useState } from 'react';
import { Search } from 'lucide-react';

export default function Navbar({ 
  books, searchTerm, setSearchTerm, setSubmittedSearch, 
  setSelectedBook, setPriceFilter, sendUbiData 
}) {
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Suggestions filter logic
  const suggestions = searchTerm.trim() === '' ? [] : books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 5);

  const handleSearchSubmit = (e) => {
    e.preventDefault(); 
    setSubmittedSearch(searchTerm); 
    setShowSuggestions(false); 
    setSelectedBook(null); 
    
    const matchedBooks = searchTerm.trim() === '' ? books : books.filter(book =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
    );

    sendUbiData('search_event', { keyword: searchTerm, results_count: matchedBooks.length });
  };

  const resetHome = () => {
    setSelectedBook(null); 
    setSearchTerm(''); 
    setSubmittedSearch('');
    setPriceFilter('All');
  };

  return (
    <nav className="bg-white p-4 rounded-xl shadow-md flex flex-col md:flex-row justify-between items-center mb-6 max-w-5xl mx-auto gap-4">
      <h1 className="text-2xl font-bold text-blue-600 cursor-pointer" onClick={resetHome}>
        EpicBooks
      </h1>

      <div className="relative w-full max-w-md">
        <form onSubmit={handleSearchSubmit} className="relative flex w-full">
          <input
            type="text"
            placeholder="Search books..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setShowSuggestions(true);
              
            }}
            className="w-full bg-gray-100 p-3 pr-12 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition">
            <Search className="w-4 h-4" />
          </button>
        </form>

        {/* THE SUGGESTIONS DROPDOWN */}
        {showSuggestions && searchTerm.length > 0 && (
          <div className="absolute top-full mt-1 w-full bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200 z-50">
            {suggestions.length > 0 ? (
              suggestions.map((sug, index) => (
                <div 
                  key={sug.id}
                  onClick={() => {
                    setSelectedBook(sug);
                    setShowSuggestions(false);
                    setSearchTerm('');
                    sendUbiData('suggestion_click', { bookId: sug.id, position: index + 1 });
                  }}
                  className="p-3 border-b hover:bg-blue-50 cursor-pointer flex gap-3 items-center"
                >
                  <img src={sug.image} alt={sug.title} className="w-10 h-14 object-cover rounded shadow-sm" />
                  <div>
                    <p className="font-bold text-sm line-clamp-1">{sug.title}</p>
                    <p className="text-xs text-gray-500">{sug.author}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-3 text-sm text-gray-500">No book found</div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}