import { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import BookCard from './components/BookCard';


const DUMMY_BOOKS = [
  { id: 1, title: 'Harry Potter & The Sorcerer\'s Stone', author: 'J.K. Rowling', price: 399, image: 'https://covers.openlibrary.org/b/id/10521270-L.jpg' },
  { id: 2, title: 'Harry Potter & The Chamber of Secrets', author: 'J.K. Rowling', price: 499, image: 'https://covers.openlibrary.org/b/id/10521273-L.jpg' },
  { id: 3, title: 'Harry Potter & The Prisoner of Azkaban', author: 'J.K. Rowling', price: 599, image: 'https://covers.openlibrary.org/b/id/10521274-L.jpg' },
  { id: 4, title: 'Into the Wild', author: 'Jon Krakauer', price: 450, image: 'https://covers.openlibrary.org/b/id/12431056-L.jpg' },
  { id: 5, title: 'Wild: From Lost to Found', author: 'Cheryl Strayed', price: 650, image: 'https://covers.openlibrary.org/b/id/8303862-L.jpg' },
  { id: 6, title: 'Into Thin Air', author: 'Jon Krakauer', price: 899, image: 'https://covers.openlibrary.org/b/id/12845017-L.jpg' },
  { id: 7, title: 'The Fellowship of the Ring', author: 'J.R.R. Tolkien', price: 999, image: 'https://covers.openlibrary.org/b/id/8447814-L.jpg' },
  { id: 8, title: 'The Two Towers', author: 'J.R.R. Tolkien', price: 1099, image: 'https://covers.openlibrary.org/b/id/8406786-L.jpg' },
  { id: 9, title: 'The Return of the King', author: 'J.R.R. Tolkien', price: 1299, image: 'https://covers.openlibrary.org/b/id/13243169-L.jpg' }
];


const sendUbiData = async (eventName, payloadData) => {
  try {
    await fetch('http://localhost:5005/api/ubi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: eventName, details: payloadData })
    });
  } catch (error) {
    console.log("Data not sent:", error);
  }
};

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [priceFilter, setPriceFilter] = useState('All');
  const [selectedBook, setSelectedBook] = useState(null);

  
  const displayBooks = DUMMY_BOOKS.filter(book => {
    const matchesSearch = submittedSearch.trim() === '' || 
      book.title.toLowerCase().includes(submittedSearch.toLowerCase()) ||
      book.author.toLowerCase().includes(submittedSearch.toLowerCase());
    
    let matchesPrice = true;
    if (priceFilter === 'Under ₹500') matchesPrice = book.price < 500;
    else if (priceFilter === '₹500 - ₹1000') matchesPrice = book.price >= 500 && book.price <= 1000;
    else if (priceFilter === 'Over ₹1000') matchesPrice = book.price > 1000;

    return matchesSearch && matchesPrice;
  });


  const handleFilterChange = (range) => {
    setPriceFilter(range);
    sendUbiData('filter_click', { filter_category: 'Price', filter_value: range });
  };

  const handleBookClick = (book, index) => {
    setSelectedBook(book);
    sendUbiData('grid_book_click', { bookId: book.id,bookTitle:book.title, clickedPosition: index + 1, searchedQuery: submittedSearch });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 font-sans text-gray-900 pb-10">
      
      <Navbar 
        books={DUMMY_BOOKS}
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        setSubmittedSearch={setSubmittedSearch}
        setSelectedBook={setSelectedBook}
        setPriceFilter={setPriceFilter}
        sendUbiData={sendUbiData}
      />

      <main className="max-w-5xl mx-auto flex flex-col md:flex-row gap-6">
        {!selectedBook ? (
          <>
            <Sidebar priceFilter={priceFilter} handleFilterChange={handleFilterChange} />

            <section className="flex-1">
              <div className="flex justify-between items-end mb-4">
                <h2 className="text-xl font-bold">
                  {submittedSearch === '' ? 'All Collection' : `Results for "${submittedSearch}"`}
                </h2>
                <span className="text-sm text-gray-500">{displayBooks.length} books found</span>
              </div>
              
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {displayBooks.length > 0 ? (
                  displayBooks.map((book, index) => (
                    <BookCard 
                      key={book.id} 
                      book={book} 
                      index={index} 
                      handleBookClick={handleBookClick} 
                    />
                  ))
                ) : (
                  <div className="col-span-full bg-white p-10 text-center rounded-xl text-gray-500">
                    
                  </div>
                )}
              </div>
            </section>
          </>
        ) : (

          <div className="bg-white p-6 md:p-10 rounded-2xl shadow-md flex flex-col md:flex-row gap-8 items-start w-full">
            <img src={selectedBook.image} alt={selectedBook.title} className="w-48 md:w-72 aspect-[2/3] object-cover rounded-xl shadow-lg" />
            <div className="flex-1">
              <button 
                onClick={() => setSelectedBook(null)}
                className="text-sm font-bold text-gray-500 hover:text-black mb-6 bg-gray-100 px-4 py-2 rounded-lg transition"
              >
                ← Back to List
              </button>
              <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 leading-tight">{selectedBook.title}</h1>
              <p className="text-xl text-gray-600 font-medium mb-2">By {selectedBook.author}</p>
              <p className="text-2xl text-green-600 font-bold mb-6">₹{selectedBook.price}</p>
              
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-100 mb-6">
                <p className="text-gray-700 leading-relaxed">
                  Bhai ye ek kamaal ki kitaab hai. Agar tu ise padhna shuru karega to chhodne ka man nahi karega. Duniya bhar mein lakho log ise pasand karte hain.
                </p>
              </div>

              <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 shadow-md transition w-full md:w-auto">
                Add to Cart
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}