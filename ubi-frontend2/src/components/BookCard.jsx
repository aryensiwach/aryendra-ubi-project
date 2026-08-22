export default function BookCard({ book, index, handleBookClick }) {
  return (
    <div 
      onClick={() => handleBookClick(book, index)} 
      className="bg-white p-4 rounded-xl shadow-sm hover:shadow-lg cursor-pointer transition flex flex-col items-center text-center relative"
    >
      <div className="absolute top-2 right-2 bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-md">
        ₹{book.price}
      </div>
      <img src={book.image} alt={book.title} className="w-32 md:w-40 aspect-[2/3] object-cover rounded-lg mb-4 shadow-md mt-4" />
      <h3 className="font-bold text-md line-clamp-2">{book.title}</h3>
      <p className="text-sm text-gray-500 mt-1">{book.author}</p>
    </div>
  );
}