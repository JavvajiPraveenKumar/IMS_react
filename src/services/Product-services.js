import api from "../components/Config"


 // Get all products
export const getProducts = async () => {
  try {
    const res = await api.get("/products/getProducts");
    return res.data;
  } catch (err) {
    console.error("Error fetching products:", err);
    return null;
  }
};

  // Delete product
export const deleteProductById = async (id) => {
  try {
    await api.delete(`/products/:${id}`);
    return true;
  } catch (err) {
    console.error(`Error deleting product with ID ${id}:`, err);
    return false;
  }
};

// Add product
export const createProduct = async (productData) => {
  try {
    const res = await api.post("/products", productData);
    return res.data;
  } catch (err) {
    console.error("Error creating product:", err);
    return null;
  }
};

// Update product
export const updateProductById = async (id, updatedData) => {
  try {
    const res = await api.put(`/products/${id}`, updatedData);
    return res.data;
  } catch (err) {
    console.error(`Error updating product with ID ${id}:`, err);
    return null;
  }
};