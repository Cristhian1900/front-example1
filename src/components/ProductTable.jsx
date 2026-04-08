function ProductTable({ products, isSubmitting, onDelete, onEdit }) {
  if (!products.length) {
    return <p className="empty-state">No hay productos cargados todavia.</p>
  }

  return (
    <>
      <h2>Listado de productos</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descripcion</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Categoria</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id || product.id}>
                <td>{product.nombre}</td>
                <td className="description-cell">{product.descripcion}</td>
                <td className="price-cell">S/{Number(product.precio).toFixed(2)}</td>
                <td>{product.stock}</td>
                <td>
                  <span className="category-chip">{product.categoria}</span>
                </td>
                <td>
                  <div className="table-actions">
                    <button
                      className="btn btn-secondary"
                      type="button"
                      onClick={() => onEdit(product)}
                      disabled={isSubmitting}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-danger"
                      type="button"
                      onClick={() => onDelete(product)}
                      disabled={isSubmitting}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default ProductTable