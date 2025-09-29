// // import ReportRow from "./ReportRow";

// // export default function ReportTable({ reports, onEdit, onDelete }) {
// //   return (
// //     <table className="w-full border">
// //       <thead>
// //         <tr className="bg-gray-200">
// //           <th>Name</th>
// //           <th>Product</th>
// //           <th>Qty</th>
// //           <th>Input</th>
// //           <th>Output</th>
// //           <th>Birr</th>
// //           <th>Date & Time</th>
// //           <th>Actions</th>
// //         </tr>
// //       </thead>
// //       <tbody>
// //         {reports.map((report) => (
// //           <ReportRow
// //             key={report.id}
// //             report={report}
// //             onEdit={onEdit}
// //             onDelete={onDelete}
// //           />
// //         ))}
// //       </tbody>
// //     </table>
// //   );
// // }

// // ReportTable.js (updated with CSS classes)
// import ReportRow from "./ReportRow";

// export default function ReportTable({ reports, onEdit, onDelete }) {
//   return (
//     <table className="report-table">
//       <thead>
//         <tr>
//           <th>Name</th>
//           <th>Product</th>
//           <th>Qty</th>
//           <th>Input</th>
//           <th>Output</th>
//           <th>Birr</th>
//           <th>Date & Time</th>
//           <th>Actions</th>
//         </tr>
//       </thead>
//       <tbody>
//         {reports.map((report) => (
//           <ReportRow
//             key={report.id}
//             report={report}
//             onEdit={onEdit}
//             onDelete={onDelete}
//           />
//         ))}
//       </tbody>
//     </table>
//   );
// }
import React from "react";

export default function ReportTable({ reports, onEdit, onDelete }) {
  return (
    <table className="report-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Product</th>
          <th>Quantity</th>
          <th>Birr</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {reports.map((report) => (
          <tr key={report.id}>
            <td>{report.name}</td>
            <td>{report.product}</td>
            <td>{report.quantity}</td>
            <td>{report.birr}</td>
            <td>{report.date}</td>
            <td>
              <button onClick={() => onEdit(report)}>✏️ Edit</button>
              <button onClick={() => onDelete(report.id)}>🗑️ Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

