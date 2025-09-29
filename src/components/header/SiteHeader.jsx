// // src/components/SiteHeader.jsx
// export default function SiteHeader({ current }) {
//   return (
//     <header className="header">
//       <h2>{current}</h2>
//       <div className="user-info">
//         <span>👤 Site Manager</span>
//       </div>
//     </header>
//   );
// }


export default function SiteHeader({ title }) {
  return (
    <header className="header">
      <h1>{title}</h1>
    </header>
  );
}
