
import {
  LayoutDashboard,
  Users,
  Wallet,
  Gavel,
  Receipt,
  ChartNoAxesCombined,
  Settings,
  LogOut
} from "lucide-react";

import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <div className="logo-icon">MC</div>

        <div>
          <h2>Monthly Committee</h2>
          <p>Management System</p>
        </div>
      </div>

      <div className="sidebar-menu">
        <p className="menu-heading">MAIN MENU</p>

        <nav>
          <a href="#" className="menu-item active">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </a>

          <a href="#" className="menu-item">
            <Users size={20} />
            <span>Members</span>
          </a>

          <a href="#" className="menu-item">
            <Wallet size={20} />
            <span>Payments</span>
          </a>

          <a href="#" className="menu-item">
            <Gavel size={20} />
            <span>Auctions</span>
          </a>

          <a href="#" className="menu-item">
            <Receipt size={20} />
            <span>Transactions</span>
          </a>

          <a href="#" className="menu-item">
            <ChartNoAxesCombined size={20} />
            <span>Reports</span>
          </a>
        </nav>
      </div>

      <div className="sidebar-bottom">
        <a href="#" className="menu-item">
          <Settings size={20} />
          <span>Settings</span>
        </a>

        <a href="#" className="menu-item logout">
          <LogOut size={20} />
          <span>Logout</span>
        </a>
      </div>

    </aside>
  );
}

export default Sidebar;
