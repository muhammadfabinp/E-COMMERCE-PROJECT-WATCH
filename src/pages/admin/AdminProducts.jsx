import {useQuery,useMutation,useQueryClient} from "@tanstack/react-query";
import { useState } from "react";
import {getProducts,createProduct,uploadProductImage,updateProduct,deleteProduct,} from "../../services/productService";


function AdminProducts() {
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [formData, setFormData] = useState({
  name: "",
  category: "",
  price: "",
  description: "",
  stock: "",
  image: "",
});
const [currentPage, setCurrentPage] = useState(1);
const [selectedCategory, setSelectedCategory] = useState("All");
const [searchTerm, setSearchTerm] = useState("");
const [sortOrder, setSortOrder] = useState("default");



const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

    const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
        name: product.name,
        category: product.category,
        price: product.price,
        description: product.description,
        stock: product.stock,
        image: product.image,
    });

    setShowForm(true);
    };


const handleSubmit = (e) => {
  e.preventDefault();

  if (editingProduct) {
updateProductMutation.mutate({
  id: editingProduct.id,
  productData: formData,
});
  } else {
    addProductMutation.mutate(formData);
  }
};

const { data: products, isLoading, isError } = useQuery({
     queryKey: ["adminProducts"],
     queryFn: getProducts,
});

const filteredProducts = (products || []).filter((product) => {
  const matchesSearch = product.name
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    product.category === selectedCategory;

  return matchesSearch && matchesCategory;
});

const sortedProducts = [...filteredProducts].sort((a, b) => {
  if (sortOrder === "lowToHigh") {
    return Number(a.price) - Number(b.price);
  }

  if (sortOrder === "highToLow") {
    return Number(b.price) - Number(a.price);
  }

  return 0;
});

const stockup=(product)=>{
 return product.price * product.stock

}

const productsPerPage = 5;

const indexOfLastProduct = currentPage * productsPerPage;

const indexOfFirstProduct =
  indexOfLastProduct - productsPerPage;

const currentProducts = sortedProducts.slice(
  indexOfFirstProduct,
  indexOfLastProduct
);

const totalPages = Math.ceil(filteredProducts.length / productsPerPage);



const queryClient = useQueryClient();

const addProductMutation = useMutation({
mutationFn: async (productData) => {
  const imagePath = await uploadProductImage(selectedImage);

  return createProduct({
    ...productData,
    image: imagePath,
  });
},

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["adminProducts"],
    });

    setFormData({
      name: "",
      category: "",
      price: "",
      description: "",
      stock: "",
      image: "",
    });
    setEditingProduct(null);
    setSelectedImage(null);
    setShowForm(false);
    setCurrentPage(1);
    alert("Product added successfully!");
  },
});

const updateProductMutation = useMutation({
  mutationFn: async ({ id, productData }) => {
    let imagePath = productData.image;

    if (selectedImage) {
      imagePath = await uploadProductImage(selectedImage);
    }

    return updateProduct(id, {
      ...productData,
      image: imagePath,
      price: Number(productData.price),
      stock: Number(productData.stock),
    });
  },

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["adminProducts"],
    });

    setFormData({
      name: "",
      category: "",
      price: "",
      description: "",
      stock: "",
      image: "",
    });

    setSelectedImage(null);
    setEditingProduct(null);
    setShowForm(false);

    alert("Product updated successfully!");
  },
});

const deleteProductMutation = useMutation({
  mutationFn: deleteProduct,

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["adminProducts"],
    });
    setCurrentPage(1);
    alert("Product deleted successfully!");
  },
});



if (isLoading) {
  return <p>Loading products...</p>;
}

if (isError) {
  return <p>Failed to load products!</p>;
}



 
return (
  <div className="w-full space-y-8">
<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
<div>
<h1 className="text-3xl font-bold text-slate-800">
Products Management
  </h1>
 <p className="text-sm text-slate-500 mt-2">
          Manage your store products, inventory and pricing.
        </p>
      </div>

{!showForm && (
<button
onClick={() => setShowForm(true)}
className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-700 transition-all shadow-sm"
>
+ Add Product
</button>
      )}
    </div>

    
    {showForm && (
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-8 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-5">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {editingProduct ? "Edit Product" : "Add New Product"}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Enter the product information below.
            </p>
          </div>
        </div>

<div className="grid grid-cols-1 md:grid-cols-2 gap-5">

    <div>
    <label className="block text-sm font-semibold text-slate-700 mb-2">
      Product Name
    </label>
    <input
    type="text"
     name="name"
    placeholder="Enter product name"
    value={formData.name}
    onChange={handleChange}
    required
    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-400 
    focus:border-transparent transition"/>
          </div>

 <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Category
            </label>
            <input
              type="text"
              name="category"
              placeholder="Enter category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Price (₹)
            </label>
            <input
              type="number"
              name="price"
              placeholder="Enter price"
              value={formData.price}
              onChange={handleChange}
              required
              className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Stock Quantity
            </label>
            <input
              type="number"
              name="stock"
              placeholder="Enter stock quantity"
              value={formData.stock}
              onChange={handleChange}
              required
              className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Product Image
            </label>
            <input
              type="file"
              accept="image/*"
              required={!editingProduct}
              onChange={(e) => setSelectedImage(e.target.files[0])}
              className="w-full border border-slate-200 rounded-xl p-3 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-slate-900 file:px-4 file:py-2 file:text-white hover:file:bg-slate-700"
            />
            {editingProduct && (
              <p className="text-xs text-slate-500 mt-2">
                Leave empty to keep the existing image.
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Product Description
            </label>
            <textarea
              name="description"
              placeholder="Enter product description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition resize-y"
            />
          </div>

        </div>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 border-t border-slate-100 pt-5">

          <button
            type="button"
            onClick={() => {
              setShowForm(false);
              setEditingProduct(null);
              setFormData({
                name: "",
                category: "",
                price: "",
                description: "",
                stock: "",
                image: "",
              });
              setSelectedImage(null);
            }}
            className="px-6 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200 transition-colors"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={
              addProductMutation.isPending ||
              updateProductMutation.isPending
            }
            className="px-6 py-3 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {addProductMutation.isPending
              ? "Adding..."
              : updateProductMutation.isPending
              ? "Updating..."
              : editingProduct
              ? "Update Product"
              : "Add Product"}
          </button>

        </div>
      </form>
    )}

    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">
            Search Products
          </label>
          <input
            type="text"
            placeholder="Search by product name..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-400 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">
            Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-amber-400 transition"
          >
            <option value="All">All Categories</option>
            {[...new Set((products || []).map((product) => product.category))].map(
              (category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              )
            )}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">
            Sort By
          </label>
          <select
            value={sortOrder}
            onChange={(e) => {
              setSortOrder(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-amber-400 transition"
          >
            <option value="default">Default Sorting</option>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>
        </div>

      </div>
    </div>

    {/* Products Table */}
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-6 py-5 border-b border-slate-100">
        <h2 className="text-lg font-bold text-slate-800">
          All Products
        </h2>
        <p className="text-sm text-slate-500">
          {filteredProducts.length} products found
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">

          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-6 py-4 font-semibold uppercase text-xs tracking-wider">
                Image
              </th>
              <th className="px-6 py-4 font-semibold uppercase text-xs tracking-wider">
                Product Name
              </th>
              <th className="px-6 py-4 font-semibold uppercase text-xs tracking-wider">
                Category
              </th>
              <th className="px-6 py-4 font-semibold uppercase text-xs tracking-wider">
                Price
              </th>
              <th className="px-6 py-4 font-semibold uppercase text-xs tracking-wider">
                Stock
              </th>
              <th className="px-6 py-4 font-semibold uppercase text-xs tracking-wider">
                Actions
              </th>
              
               <th className="px-6 py-4 font-semibold uppercase text-xs tracking-wider">
                stock total 
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">

            {filteredProducts.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                  No matching products found.
                </td>
              </tr>
            ) : (
              currentProducts.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-slate-50 transition-colors"
                >

                  <td className="px-6 py-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-xl border border-slate-200"
                    />
                  </td>

                  <td className="px-6 py-4 font-semibold text-slate-800 whitespace-nowrap">
                    {product.name}
                  </td>

                  <td className="px-6 py-4 text-slate-500">
                    {product.category}
                  </td>

                  <td className="px-6 py-4 font-semibold text-slate-800 whitespace-nowrap">
                    ₹{product.price}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        Number(product.stock) === 0
                          ? "bg-red-100 text-red-700"
                          : Number(product.stock) <= 5
                          ? "bg-amber-100 text-amber-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {Number(product.stock) === 0
                        ? "Out of Stock"
                        : `${product.stock} Available`}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">

                      <button
                        onClick={() => handleEdit(product)}
                        className="px-4 py-2 rounded-lg bg-blue-50 text-blue-700 font-semibold hover:bg-blue-100 transition-colors"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => {
                          const confirmDelete = window.confirm(
                            "Are you sure you want to delete this product?"
                          );

                          if (confirmDelete) {
                            deleteProductMutation.mutate(product.id);
                          }
                        }}
                        disabled={deleteProductMutation.isPending}
                        className="px-4 py-2 rounded-lg bg-red-50 text-red-700 font-semibold hover:bg-red-100 disabled:opacity-50 transition-colors"
                      >
                        Delete
                      </button>

                      
                    </div>
                  </td>
                  
 <td className="px-6 py-4 font-semibold text-slate-800 whitespace-nowrap">
                        {stockup(product)}
                        </td> 

                </tr>
              ))
            )}

          </tbody>
        </table>
      </div>
    </div>

    {totalPages > 1 && (
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 py-3">

        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
        >
          Previous
        </button>

        <p className="text-sm font-semibold text-slate-600">
          Page {currentPage} of {totalPages}
        </p>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
        >
          Next
        </button>

      </div>
    )}

  </div>
);

}

export default AdminProducts;