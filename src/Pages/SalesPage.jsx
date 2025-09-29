import SiteSidebar from "../components/sidebar/SiteSidebar";
import SiteHeader from "../components/header/SiteHeader";
import SaleForm from "../components/sales/SalesForm";
import SaleList from "../components/sales/SaleList";

export default function SalesPage() {
  return (
    <div className="page">
      <SiteSidebar />
      <div className="main-content">
        <SiteHeader title="Sales Management" />
        <SaleForm />
        <SaleList />
      </div>
    </div>
  );
}
