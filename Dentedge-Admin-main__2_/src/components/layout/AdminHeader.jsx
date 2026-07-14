// import { memo } from "react";
// import { LogOut, User } from "lucide-react";
// import { Button } from "../../components/ui/button";
// import { useAuth } from "../../contexts/AuthContext";
// import { useNavigate } from "react-router-dom";

// export const AdminHeader = memo(function AdminHeader() {
//   const { admin, logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login", { replace: true });
//   };

//   return (
//     <header className="h-14 bg-card  flex items-center justify-end px-6 sticky top-0 z-20">
//       <div className="flex items-center gap-3">
//         <div className="flex items-center gap-2">
//           <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
//             <User className="h-4 w-4 text-accent-foreground" />
//           </div>
//           <span className="text-sm font-medium text-foreground">
//             {admin?.email || "Admin"}
//           </span>
//         </div>

//         <Button
//           variant="ghost"
//           size="sm"
//           className="text-muted-foreground hover:text-destructive"
//           onClick={handleLogout}
//         >
//           <LogOut className="h-4 w-4" />
//         </Button>
//       </div>
//     </header>
//   );
// });


import { memo } from "react";
import { Bell, Search, LogOut } from "lucide-react";
import { Button } from "../../components/ui/button";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/appointments": "Appointments",
  "/patients": "Patients",
  "/treatments": "Treatments",
  "/payments": "Payments",
  "/leads": "Leads",
  "/followups": "Follow-ups",
  "/campaigns": "Campaigns",
  "/mobile-camps": "Mobile Camps",
  "/companies": "Companies",
  "/clinics": "Clinics",
  "/users-roles": "Users & Roles",
  "/settings": "Settings",
};

const actionButtons = {
  "/dashboard": "+ New Appointment",
  "/appointments": "+ Book New",
  "/patients": "+ Add Patient",
  "/treatments": "+ Add Treatment",
  "/payments": "+ New Payment",
  "/leads": "+ New Lead",
  "/followups": "+ Add Follow-up",
  "/campaigns": "+ New Campaign",
  "/mobile-camps": "+ Create Camp",
  "/companies": "+ Add Company",
  "/clinics": "+ Add Clinic",
  "/users-roles": "+ Add User",
  "/settings": "Save Settings",
};

export const AdminHeader = memo(function AdminHeader() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const pageTitle =
    pageTitles[location.pathname] || "Dental CRM";

  const actionLabel =
    actionButtons[location.pathname] || "+ Create";

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="h-20 bg-card border-b px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Left */}
      <div>
        <h1 className="text-xl font-semibold text-foreground">
          {pageTitle}
        </h1>

        <p className="text-sm text-muted-foreground">
          {today}
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm">
          <Search className="h-4 w-4 mr-2" />
          Search
        </Button>

        <Button variant="outline" size="icon">
          <Bell className="h-4 w-4" />
        </Button>

        <Button size="sm">
          {actionLabel}
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
});