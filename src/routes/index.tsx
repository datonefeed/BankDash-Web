import { Route } from "react-router-dom"
import MainLayout from "../layouts/MainLayout"
import Dashboard from "../pages/Dashboard"
import Products from "../pages/Products"
import Orders from "../pages/Orders"
import Customers from "../pages/Customers"
// import ProductList from "../pages/ProductList"
import Categories from "../pages/Categories"
import AddProduct from "../pages/AddProduct"
import ProductDetail from "../pages/ProductDetail"
import EditProduct from "../pages/EditProduct"
import CategoryForm from "../pages/CategoryForm"
import OrderDetail from "../pages/OrderDetail"
import OrderForm from "../pages/OrderForm"

const AppRoutes = (
  <Route element={<MainLayout />}>
    <Route path="/" element={<Dashboard />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="products" element={<Products />} />
      <Route path="/products/new" element={<AddProduct />} />
      <Route path="/products/view/:id" element={<ProductDetail />} />
      <Route path="/products/edit/:id" element={<EditProduct />} />
    <Route/>
    <Route path="categories" element={<Categories />} />
      <Route path="/categories/new" element={<CategoryForm />} />
      <Route path="/categories/edit/:id" element={<CategoryForm />} />
    <Route/>
    <Route path="/orders" element={<Orders />} />
      <Route path="/orders/new" element={<OrderForm />} />
      <Route path="/orders/view/:id" element={<OrderDetail />} />
      <Route path="/orders/edit/:id" element={<OrderForm />} />
    <Route/>
    <Route path="/customers" element={<Customers />} />
  </Route>
)

export default AppRoutes
