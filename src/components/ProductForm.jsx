import { useEffect, useState } from 'react'

const INITIAL_FORM = {
  nombre: '',
  descripcion: '',
  precio: '',
  stock: '',
  categoria: 'Electrónica',
}

const CATEGORY_OPTIONS = ['Electrónica', 'Ropa', 'Alimentos', 'Hogar', 'Otros']

const normalizeCategory = (category) => {
  if (category === 'Electronica') {
    return 'Electrónica'
  }

  return CATEGORY_OPTIONS.includes(category) ? category : 'Otros'
}

function ProductForm({ editingProduct, isSubmitting, onCancelEdit, onSubmit }) {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        nombre: editingProduct.nombre ?? '',
        descripcion: editingProduct.descripcion ?? '',
        precio: String(editingProduct.precio ?? ''),
        stock: String(editingProduct.stock ?? ''),
        categoria: normalizeCategory(editingProduct.categoria),
      })
      setFormError('')
      return
    }

    setFormData(INITIAL_FORM)
    setFormError('')
  }, [editingProduct])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const { nombre, descripcion, precio, stock, categoria } = formData

    if (!nombre.trim() || !descripcion.trim() || !categoria) {
      return 'Completa todos los campos obligatorios.'
    }

    const parsedPrice = Number(precio)
    const parsedStock = Number(stock)

    if (Number.isNaN(parsedPrice) || Number.isNaN(parsedStock)) {
      return 'Precio y stock deben ser numeros validos.'
    }

    if (parsedPrice < 0 || parsedStock < 0) {
      return 'Precio y stock deben ser mayores o iguales a 0.'
    }

    return ''
  }

  const handleCancelEdit = () => {
    setFormData(INITIAL_FORM)
    setFormError('')
    onCancelEdit()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFormError('')

    const error = validate()
    if (error) {
      setFormError(error)
      return
    }

    const success = await onSubmit({
      nombre: formData.nombre.trim(),
      descripcion: formData.descripcion.trim(),
      precio: Number(formData.precio),
      stock: Number(formData.stock),
      categoria: formData.categoria,
    })

    if (success) {
      setFormData(INITIAL_FORM)
      setFormError('')
    }
  }

  return (
    <>
      <h2>{editingProduct ? 'Editar producto' : 'Nuevo producto'}</h2>
      <form className="product-form" onSubmit={handleSubmit}>
        <label>
          Nombre
          <input
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            placeholder="Ej: Auriculares Bluetooth"
          />
        </label>

        <label>
          Descripcion
          <textarea
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            required
            rows={3}
            placeholder="Describe brevemente el producto"
          />
        </label>

        <div className="row-two-columns">
          <label>
            Precio
            <input
              type="number"
              name="precio"
              value={formData.precio}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
              placeholder="0.00"
            />
          </label>

          <label>
            Stock
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              required
              min="0"
              step="1"
              placeholder="0"
            />
          </label>
        </div>

        <label>
          Categoria
          <select
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            required
          >
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        {formError ? <p className="inline-error">{formError}</p> : null}

        <div className="form-actions">
          <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Guardando...' : editingProduct ? 'Actualizar' : 'Crear producto'}
          </button>

          {editingProduct ? (
            <button
              className="btn btn-neutral"
              type="button"
              onClick={handleCancelEdit}
              disabled={isSubmitting}
            >
              Cancelar edicion
            </button>
          ) : null}
        </div>
      </form>
    </>
  )
}

export default ProductForm