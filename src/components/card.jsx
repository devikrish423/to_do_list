const Card = ({ id, text, onDelete }) => {
  return (
    <div className="card">
      <span>{text}</span>

      <button onClick={() => onDelete(id)}>
        Delete
      </button>
    </div>
  );
};

export default Card;