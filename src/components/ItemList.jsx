export default function ItemDetail({ item }) {
  return (
    <section>
      <h2>{item.name}</h2>
      <p>ID: {item.id}</p>
      <p>Price: {item.price ?? 'N/A'}</p>
    </section>
  );
}
