import Navbar from "../components/layout/Navbar";
import ChatTicketWidget from "../components/ChatTicketWidget";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <ChatTicketWidget />
    </>
  );
};

export default AppLayout;
