import SiteSidebar from "../components/sidebar/SiteSidebar";
import SiteHeader from "../components/header/SiteHeader";
import MessageForm from "../components/messages/MessageForm";
import MessageList from "../components/messages/MessageList";

export default function MessagesPage() {
  return (
    <div className="page">
      <SiteSidebar />
      <div className="main-content">
        <SiteHeader title="Messages to GM" />
        <MessageForm />
        <MessageList />
      </div>
    </div>
  );
}
