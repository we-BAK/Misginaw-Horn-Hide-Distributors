// // src/components/MessageForm.jsx
// import { useState } from "react";

// export default function MessageForm() {
//   const [content, setContent] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     await fetch("/api/messages", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ content }),
//     });
//     alert("Message sent to General Manager!");
//     setContent("");
//   };

//   return (
//     <form className="form" onSubmit={handleSubmit}>
//       <h3>Send Message to GM</h3>
//       <textarea
//         placeholder="Write your message..."
//         value={content}
//         onChange={(e) => setContent(e.target.value)}
//         required
//       />
//       <button type="submit">Send</button>
//     </form>
//   );
// }


import { useState } from "react";

export default function MessageForm() {
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("New Message:", content);
    setContent("");
    // TODO: connect with Supabase
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your message..."
      />
      <button type="submit">Send</button>
    </form>
  );
}
