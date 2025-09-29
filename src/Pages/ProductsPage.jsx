import SiteSidebar from "../components/sidebar/SiteSidebar";
import SiteHeader from "../components/header/SiteHeader";
import ProductForm from "../components/products/ProductForm";
import ProductList from "../components/products/ProductList";

export default function ProductsPage() {
  return (
    <div className="page">
      <SiteSidebar />
      <div className="main-content">
        <SiteHeader title="Manage Products" />
        <ProductForm />
        <ProductList />
      </div>
    </div>
  );
}
