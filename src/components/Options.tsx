const Options = ({ id }: { id: number }) => {
  return (
    <div className="space-x-2 flex items-center">
      <form method="POST">
        <input type="hidden" name="edit" value={id} />
        <button
          type="submit"
          className="cursor-pointer text-amber-500"
        >
          ✎ Edit
        </button>
      </form>
      <form method="POST">
        <input type="hidden" name="delete" value={id} />
        <button
          type="submit"
          className="cursor-pointer text-red-500"
        >
          🗑️ Delete
        </button>
      </form>
    </div>
  );
};

export default Options;
