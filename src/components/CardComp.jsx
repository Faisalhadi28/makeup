export default function CardComp({ item, onClick }) {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-2 bg-white border border-pink-200 px-3 py-2 rounded-lg hover:bg-pink-100 transition cursor-pointer shadow-sm"
    >
      {item.image && (
        <img
          src={item.image}
          alt={item.name}
          className="w-6 h-6 object-cover rounded"
        />
      )}
      <span className="text-sm capitalize text-gray-700 font-medium">
        {item.name}
      </span>
    </div>
  );
}