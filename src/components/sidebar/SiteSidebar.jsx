// // src/components/SiteSidebar.jsx
// export default function SiteSidebar({ onSectionChange, current }) {
//   const menu = [
//     "Dashboard",
//     "Register Product",
//     "Inventory",
//     "Sales",
//     "Messages",
//   ];

//   return (
//     <aside className="sidebar">
//       <h2>🐂 Bull Materials</h2>
//       <nav>
//         <ul>
//           {menu.map((item) => (
//             <li
//               key={item}
//               className={current === item ? "active" : ""}
//               onClick={() => onSectionChange(item)}
//             >
//               {item}
//             </li>
//           ))}
//         </ul>
//       </nav>
//     </aside>
//   );
// }




import { Link } from "react-router-dom";

export default function SiteSidebar() {
  return (
    <aside className="sidebar">
      <h2>Site Manager</h2>
      <nav>
        <ul>
          <li>
            <Link to="/">Dashboard</Link>
          </li>
          <li>
            <Link to="/products">Products</Link>
          </li>
          <li>
            <Link to="/sales">Sales</Link>
          </li>
          <li>
            <Link to="/messages">Messages</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
