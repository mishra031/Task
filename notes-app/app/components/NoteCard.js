export default function NoteCard({ note, onEdit, onDelete }) {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <h2 className="text-xl font-semibold text-gray-800 mb-3">{note.title}</h2>
      <p className="text-gray-600 mb-4 line-clamp-4">{note.content}</p>
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-400">
          {formatDate(note.createdAt)}
        </span>
        <div className="space-x-2">
          <button
            onClick={onEdit}
            className="text-blue-600 hover:text-blue-800 px-3 py-1"
          >
            Edit
          </button>
          <button
            onClick={onDelete}
            className="text-red-600 hover:text-red-800 px-3 py-1"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
