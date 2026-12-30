export default function Card({ title, description, image, actionLabel, onAction }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col justify-between shadow-sm">
      <div>
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full h-36 object-cover rounded mb-4"
          />
        )}
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-4">{description}</p>
      </div>
      {actionLabel && (
        <button
          onClick={onAction}
          className="self-start text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          {actionLabel} →
        </button>
      )}
    </div>
  );
}