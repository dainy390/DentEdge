// import { memo } from "react";
// import {
//   LayoutDashboard,
//   FileText,
//   Calendar,
//   MessageSquare,
// } from "lucide-react";
// import { NavLink } from "../NavLink";

// const navItems = [
//   { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
//   { title: "Blogs", url: "/blogs", icon: FileText },
//   { title: "Bookings", url: "/bookings", icon: Calendar },
//   { title: "Contact Queries", url: "/contacts", icon: MessageSquare },
// ];

// export const AdminSidebar = memo(function AdminSidebar() {
//   return (
//     <aside className="fixed left-0 top-0 bottom-0 w-[260px] bg-card   flex flex-col z-30">
//       <div className="h-14 flex items-center px-6  ">
//         <div className="flex items-center gap-2">
//           <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
//             <span className="text-primary-foreground font-bold text-sm">
//               D
//             </span>
//           </div>
//           <span className="font-semibold text-foreground">
//             DentalAdmin
//           </span>
//         </div>
//       </div>

//       <nav className="flex-1 px-3 py-4 space-y-1">
//         {navItems.map((item) => (
//           <NavLink
//             key={item.url}
//             to={item.url}
//             end
//             className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
//             activeClassName="bg-sidebar-accent text-sidebar-accent-foreground"
//           >
//             <item.icon className="h-4 w-4" />
//             <span>{item.title}</span>
//           </NavLink>
//         ))}
//       </nav>
//     </aside>
//   );
// });

// import { memo } from "react";
// import {
//   LayoutDashboard,
//   Calendar,
//   Users,
//   Stethoscope,
//   CreditCard,
//   Target,
//   Bell,
//   Megaphone,
//   Briefcase,
//   Building2,
//   Hospital,
//   UserCog,
//   Settings,
// } from "lucide-react";
// import { NavLink } from "../NavLink";

// const mainItems = [
//   { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
//   { title: "Appointments", url: "/appointments", icon: Calendar, badge: 4 },
//   { title: "Patients", url: "/patients", icon: Users },
//   { title: "Treatments", url: "/treatments", icon: Stethoscope },
//   { title: "Payments", url: "/payments", icon: CreditCard },
// ];

// const crmItems = [
//   { title: "Leads", url: "/leads", icon: Target, badge: 7 },
//   { title: "Follow-ups", url: "/followups", icon: Bell },
//   { title: "Campaigns", url: "/campaigns", icon: Megaphone },
// ];

// const campItems = [
//   { title: "Mobile Camps", url: "/mobile-camps", icon: Briefcase },
//   { title: "Companies", url: "/companies", icon: Building2 },
// ];

// const adminItems = [
//   { title: "Clinics", url: "/clinics", icon: Hospital },
//   { title: "Users & Roles", url: "/users-roles", icon: UserCog },
//   { title: "Settings", url: "/settings", icon: Settings },
// ];

// const NavSection = ({ title, items }) => (
//   <div className="mb-5">
//     <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
//       {title}
//     </p>

//     <div className="space-y-1">
//       {items.map((item) => (
//         <NavLink
//           key={item.url}
//           to={item.url}
//           end
//           className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
//           activeClassName="bg-primary/10 text-primary"
//         >
//           <item.icon className="h-4 w-4 shrink-0" />

//           <span>{item.title}</span>

//           {item.badge && (
//             <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-semibold text-white">
//               {item.badge}
//             </span>
//           )}
//         </NavLink>
//       ))}
//     </div>
//   </div>
// );

// export const AdminSidebar = memo(function AdminSidebar() {
//   return (
//     <aside className="fixed left-0 top-0 bottom-0 w-[260px] bg-card border-r flex flex-col z-30">
//       {/* Logo */}
//       <div className="h-16 px-6 flex flex-col justify-center border-b">
//         <div className="flex items-center gap-3">
//           <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">
//             D
//           </div>

//           <div>
//             <h2 className="font-semibold text-foreground">
//               DentalCRM
//             </h2>
//             <p className="text-xs text-muted-foreground">
//               Super Admin
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Navigation */}
//       <nav className="flex-1 overflow-y-auto px-3 py-4">
//         <NavSection title="Main" items={mainItems} />

//         <NavSection title="CRM" items={crmItems} />

//         <NavSection title="Camps" items={campItems} />

//         <NavSection title="Admin" items={adminItems} />
//       </nav>

//       {/* User */}
//       <div className="border-t p-4">
//         <div className="flex items-center gap-3 rounded-lg p-2 hover:bg-accent cursor-pointer">
//           <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-semibold">
//             SA
//           </div>

//           <div>
//             <p className="text-sm font-medium">
//               Super Admin
//             </p>
//             <p className="text-xs text-muted-foreground">
//               admin@clinic.com
//             </p>
//           </div>
//         </div>
//       </div>
//     </aside>
//   );
// });

import { memo } from "react";
import {
  LayoutDashboard,
  FileText,
  Calendar,
  MessageSquare,
  Users,
  Stethoscope,
  CreditCard,
  Target,
  Bell,
  Megaphone,
  Briefcase,
  Building2,
  Hospital,
  UserCog,
  Settings,
} from "lucide-react";
import { NavLink } from "../NavLink";

const mainItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },

  // Existing Features
  { title: "Blogs", url: "/blogs", icon: FileText },
  { title: "Bookings", url: "/bookings", icon: Calendar },
  { title: "Contact Queries", url: "/contacts", icon: MessageSquare },

  // Dental CRM
  { title: "Appointments", url: "/appointments", icon: Calendar, badge: 4 },
  { title: "Patients", url: "/patients", icon: Users },
  { title: "Treatments", url: "/treatments", icon: Stethoscope },
  { title: "Payments", url: "/payments", icon: CreditCard },
];

const crmItems = [
  { title: "Leads", url: "/leads", icon: Target, badge: 7 },
  { title: "Follow-ups", url: "/followups", icon: Bell },
  { title: "Campaigns", url: "/campaigns", icon: Megaphone },
];

const campItems = [
  { title: "Mobile Camps", url: "/mobile-camps", icon: Briefcase },
  { title: "Companies", url: "/companies", icon: Building2 },
];

const adminItems = [
  { title: "Clinics", url: "/clinics", icon: Hospital },
  { title: "Users & Roles", url: "/users-roles", icon: UserCog },
  { title: "Settings", url: "/settings", icon: Settings },
];

const NavSection = ({ title, items }) => (
  <div className="mb-5">
    <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
      {title}
    </p>

    <div className="space-y-1">
      {items.map((item) => (
        <NavLink
          key={item.url}
          to={item.url}
          end
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          activeClassName="bg-primary/10 text-primary"
        >
          <item.icon className="h-4 w-4 shrink-0" />

          <span>{item.title}</span>

          {item.badge && (
            <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-semibold text-white">
              {item.badge}
            </span>
          )}
        </NavLink>
      ))}
    </div>
  </div>
);

export const AdminSidebar = memo(function AdminSidebar() {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[260px] bg-card border-r flex flex-col z-30">
      {/* Logo */}
      <div className="h-16 px-6 flex items-center border-b">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">
            D
          </div>

          <div>
            <h2 className="font-semibold text-foreground">
              DentalCRM
            </h2>

            <p className="text-xs text-muted-foreground">
              Super Admin
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <NavSection title="Main" items={mainItems} />
        <NavSection title="CRM" items={crmItems} />
        <NavSection title="Camps" items={campItems} />
        <NavSection title="Admin" items={adminItems} />
      </nav>

      {/* User */}
      <div className="border-t p-4">
        <div className="flex items-center gap-3 rounded-lg p-2 hover:bg-accent cursor-pointer transition-colors">
          <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-semibold">
            SA
          </div>

          <div>
            <p className="text-sm font-medium">
              Super Admin
            </p>

            <p className="text-xs text-muted-foreground">
              admin@clinic.com
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
});