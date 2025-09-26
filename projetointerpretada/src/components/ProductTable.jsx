import { useState } from "react";

export default function ProductTable({ initialProducts }) {
  const [products, setProducts] = useState(initialProducts);

  const handleRemove = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <table className="product-table">
      <thead>
        <tr>
          <th>Código</th>
          <th>Produto</th>
          <th>Preço</th>
          <th>Ação</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.name}</td>
            <td>R$ {p.price.toFixed(2)}</td>
            <td>
              <button onClick={() => handleRemove(p.id)}>Remover</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
