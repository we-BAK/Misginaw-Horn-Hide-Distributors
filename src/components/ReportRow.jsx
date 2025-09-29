// export default function ReportRow({ report, onEdit, onDelete }) {
//   return (
//     <tr className="border-t">
//       <td>{report.name}</td>
//       <td>{report.product}</td>
//       <td>{report.quantity}</td>
//       <td>{report.input}</td>
//       <td>{report.output}</td>
//       <td>{report.birr}</td>
//       <td>{new Date(report.date_time).toLocaleString()}</td>
//       <td>
//         <button
//           onClick={() => onEdit(report)}
//           className="px-2 py-1 bg-blue-500 text-white rounded mr-2"
//         >
//           Edit
//         </button>
//         <button
//           onClick={() => onDelete(report.id)}
//           className="px-2 py-1 bg-red-500 text-white rounded"
//         >
//           Delete
//         </button>
//       </td>
//     </tr>
//   );
// }

// ReportRow.js (updated with CSS classes)
export default function ReportRow({ report, onEdit, onDelete }) {
  return (
    <tr>
      <td>{report.name}</td>
      <td>{report.product}</td>
      <td>{report.quantity}</td>
      <td>{report.input}</td>
      <td>{report.output}</td>
      <td>{report.birr}</td>
      <td>{new Date(report.date_time).toLocaleString()}</td>
      <td>
        <button
          onClick={() => onEdit(report)}
          className="edit-btn"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(report.id)}
          className="delete-btn"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}