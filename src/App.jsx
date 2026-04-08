import { useEffect, useState } from 'react'
import ProductForm from './components/ProductForm'
import ProductTable from './components/ProductTable'
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from './services/productService'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [feedback, setFeedback] = useState({ type: '', message: '' })

  const loadProducts = async () => {
    setLoading(true)

    try {
      const data = await getProducts()
      setProducts(data)
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error.message || 'No se pudieron cargar los productos.',
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const handleSubmit = async (productData) => {
    setIsSubmitting(true)
    setFeedback({ type: '', message: '' })

    try {
      if (editingProduct) {
        await updateProduct(editingProduct._id || editingProduct.id, productData)
        setFeedback({ type: 'success', message: 'Producto actualizado con exito.' })
      } else {
        await createProduct(productData)
        setFeedback({ type: 'success', message: 'Producto creado con exito.' })
      }

      setEditingProduct(null)
      await loadProducts()
      return true
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error.message || 'No se pudo guardar el producto.',
      })
      return false
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setFeedback({ type: '', message: '' })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancelEdit = () => {
    setEditingProduct(null)
  }

  const handleDelete = async (product) => {
    const productId = product._id || product.id
    if (!productId) {
      setFeedback({
        type: 'error',
        message: 'No se encontro el identificador del producto.',
      })
      return
    }

    const confirmed = window.confirm(
      `Se eliminara "${product.nombre}". Esta accion no se puede deshacer.`,
    )

    if (!confirmed) {
      return
    }

    setIsSubmitting(true)
    setFeedback({ type: '', message: '' })

    try {
      await deleteProduct(productId)
      setFeedback({ type: 'success', message: 'Producto eliminado con exito.' })
      await loadProducts()
      if (editingProduct && (editingProduct._id || editingProduct.id) === productId) {
        setEditingProduct(null)
      }
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error.message || 'No se pudo eliminar el producto.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <div>
          <h1>Gestion de Productos</h1>
          <p>Administra tu catalogo: crea, edita y elimina productos en tiempo real.</p>
        </div>
        <div className="header-meta">
          <span className="stat-pill">{products.length} productos</span>
        </div>
      </header>

      {feedback.message ? (
        <div
          className={`feedback-banner ${feedback.type === 'error' ? 'feedback-error' : 'feedback-success'}`}
          role="alert"
        >
          {feedback.message}
        </div>
      ) : null}

      <section className="content-grid">
        <div className="card form-card">
          <ProductForm
            editingProduct={editingProduct}
            isSubmitting={isSubmitting}
            onCancelEdit={handleCancelEdit}
            onSubmit={handleSubmit}
          />
        </div>

        <div className="card table-card">
          {loading ? (
            <div className="loading">Cargando productos...</div>
          ) : (
            <ProductTable
              products={products}
              isSubmitting={isSubmitting}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          )}
        </div>
      </section>
    </main>
  )
}

export default App
