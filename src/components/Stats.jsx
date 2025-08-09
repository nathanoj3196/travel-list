export default function Stats({ items }) {
  if (!items.length)
    return (
      <footer className="stats">
        <em>Start adding some items to your packing list</em>
      </footer>
    );

  const itemLength = items.length;
  const itemPacked = items.filter((item) => item.packed).length;
  const packedPercentage = Math.round((itemPacked / itemLength) * 100);

  return (
    <footer className="stats">
      <em>
        {packedPercentage === 100
          ? "You got everything! Ready to go ✈️"
          : `👜 You have ${itemLength} items on your list, and you already packed
        ${itemPacked} (${packedPercentage}%)`}
      </em>
    </footer>
  );
}
