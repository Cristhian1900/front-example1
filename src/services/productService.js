export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://rest-api-example1-2.onrender.com'

const PRODUCTS_ENDPOINT = `${API_BASE_URL}/productos`

const unwrapPayload = (payload) => {
  if (payload && typeof payload === 'object' && 'data' in payload) {
    return payload.data
  }

  return payload
}

const request = async (url, options = {}) => {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  if (!response.ok) {
    let message = 'Error inesperado al comunicarse con la API.'

    try {
      const errorData = await response.json()
      message = errorData.message || message
    } catch {
      message = `${message} Codigo: ${response.status}`
    }

    throw new Error(message)
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export const getProducts = async () => {
  const payload = await request(PRODUCTS_ENDPOINT)
  const data = unwrapPayload(payload)
  return Array.isArray(data) ? data : []
}

export const createProduct = async (productData) =>
  request(PRODUCTS_ENDPOINT, {
    method: 'POST',
    body: JSON.stringify(productData),
  }).then(unwrapPayload)

export const updateProduct = async (id, productData) =>
  request(`${PRODUCTS_ENDPOINT}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(productData),
  }).then(unwrapPayload)

export const deleteProduct = async (id) =>
  request(`${PRODUCTS_ENDPOINT}/${id}`, {
    method: 'DELETE',
  }).then(unwrapPayload)