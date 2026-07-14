// import { useState } from "react";

// const initialUsers = [
//   {
//     id: "AD001",
//     name: "Super Admin",
//     email: "admin@clinic.com",
//     role: "Admin",
//     status: "Active",
//   },
//   {
//     id: "DR001",
//     name: "Dr. Sharma",
//     email: "drsharma@clinic.com",
//     role: "Doctor",
//     status: "Active",
//   },
//   {
//     id: "ST001",
//     name: "Priya Singh",
//     email: "priya@clinic.com",
//     role: "Staff",
//     status: "Active",
//   },
// ];

// export default function UsersRoles() {
//   const [users, setUsers] = useState(initialUsers);
//   const [showForm, setShowForm] = useState(false);
//   const [filterRole, setFilterRole] = useState("All");

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     role: "Doctor",
//   });

//   const generateUserId = (role) => {
//     const prefixes = {
//       Doctor: "DR",
//       Staff: "ST",
//       Admin: "AD",
//       Receptionist: "RC",
//     };

//     const prefix = prefixes[role];

//     const count =
//       users.filter((u) => u.role === role).length + 1;

//     return `${prefix}${String(count).padStart(3, "0")}`;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const newUser = {
//       id: generateUserId(formData.role),
//       name: formData.name,
//       email: formData.email,
//       role: formData.role,
//       status: "Active",
//     };

//     setUsers([...users, newUser]);

//     setFormData({
//       name: "",
//       email: "",
//       phone: "",
//       role: "Doctor",
//     });

//     setShowForm(false);
//   };

//   const filteredUsers =
//     filterRole === "All"
//       ? users
//       : users.filter((u) => u.role === filterRole);

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-semibold">
//             Users & Roles
//           </h1>
//           <p className="text-sm text-gray-500">
//             Manage doctors, staff and admins
//           </p>
//         </div>

//         <button
//           onClick={() => setShowForm(!showForm)}
//           className="px-4 py-2 bg-blue-600 text-white rounded-lg"
//         >
//           + Create New User
//         </button>
//       </div>

//       {/* Create User Form */}
//       {showForm && (
//         <div className="border rounded-xl p-5 bg-white">
//           <h2 className="text-lg font-semibold mb-4">
//             Create New User
//           </h2>

//           <form
//             onSubmit={handleSubmit}
//             className="grid grid-cols-1 md:grid-cols-2 gap-4"
//           >
//             <input
//               type="text"
//               placeholder="Full Name"
//               required
//               className="border rounded-lg px-3 py-2"
//               value={formData.name}
//               onChange={(e) =>
//                 setFormData({
//                   ...formData,
//                   name: e.target.value,
//                 })
//               }
//             />

//             <input
//               type="email"
//               placeholder="Email"
//               required
//               className="border rounded-lg px-3 py-2"
//               value={formData.email}
//               onChange={(e) =>
//                 setFormData({
//                   ...formData,
//                   email: e.target.value,
//                 })
//               }
//             />

//             <input
//               type="text"
//               placeholder="Phone"
//               className="border rounded-lg px-3 py-2"
//               value={formData.phone}
//               onChange={(e) =>
//                 setFormData({
//                   ...formData,
//                   phone: e.target.value,
//                 })
//               }
//             />

//             <select
//               className="border rounded-lg px-3 py-2"
//               value={formData.role}
//               onChange={(e) =>
//                 setFormData({
//                   ...formData,
//                   role: e.target.value,
//                 })
//               }
//             >
//               <option>Doctor</option>
//               <option>Staff</option>
//               <option>Admin</option>
//               <option>Receptionist</option>
//             </select>

//             <button
//               type="submit"
//               className="bg-green-600 text-white py-2 px-4 rounded-lg"
//             >
//               Create User
//             </button>
//           </form>
//         </div>
//       )}

//       {/* Filter */}
//       <div className="flex justify-end">
//         <select
//           value={filterRole}
//           onChange={(e) => setFilterRole(e.target.value)}
//           className="border rounded-lg px-3 py-2"
//         >
//           <option>All</option>
//           <option>Doctor</option>
//           <option>Staff</option>
//           <option>Admin</option>
//           <option>Receptionist</option>
//         </select>
//       </div>

//       {/* Users Table */}
//       <div className="overflow-x-auto bg-white border rounded-xl">
//         <table className="w-full">
//           <thead>
//             <tr className="border-b bg-gray-50">
//               <th className="text-left p-4">User ID</th>
//               <th className="text-left p-4">Name</th>
//               <th className="text-left p-4">Email</th>
//               <th className="text-left p-4">Role</th>
//               <th className="text-left p-4">Status</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredUsers.map((user) => (
//               <tr
//                 key={user.id}
//                 className="border-b"
//               >
//                 <td className="p-4">{user.id}</td>
//                 <td className="p-4">{user.name}</td>
//                 <td className="p-4">{user.email}</td>
//                 <td className="p-4">{user.role}</td>
//                 <td className="p-4">
//                   <span className="px-2 py-1 bg-green-100 text-green-700 rounded">
//                     {user.status}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }



import { useState } from "react";

const initialUsers = [
  {
    id: "AD001",
    name: "Super Admin",
    email: "admin@clinic.com",
    role: "Admin",
    password: "123456",
    status: "Active",
  },
  {
    id: "DR001",
    name: "Dr. Sharma",
    email: "drsharma@clinic.com",
    role: "Doctor",
    password: "123456",
    status: "Active",
  },
  {
    id: "ST001",
    name: "Priya Singh",
    email: "priya@clinic.com",
    role: "Staff",
    password: "123456",
    status: "Active",
  },
];

export default function UsersRoles() {
  const [users, setUsers] = useState(initialUsers);
  const [showForm, setShowForm] = useState(false);
  const [filterRole, setFilterRole] = useState("All");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Doctor",
  });

  const generateUserId = (role) => {
    const prefixes = {
      Doctor: "DR",
      Staff: "ST",
      Admin: "AD",
      Receptionist: "RC",
    };

    const prefix = prefixes[role];
    const count =
      users.filter((u) => u.role === role).length + 1;

    return `${prefix}${String(count).padStart(3, "0")}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newUser = {
      id: generateUserId(formData.role),
      name: formData.name,
      email: formData.email,
      role: formData.role,
      password: "123456",
      status: "Active",
    };

    setUsers([...users, newUser]);

    setFormData({
      name: "",
      email: "",
      phone: "",
      role: "Doctor",
    });

    setShowForm(false);
  };

  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const filteredUsers =
    filterRole === "All"
      ? users
      : users.filter((u) => u.role === filterRole);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Users & Roles
          </h1>
          <p className="text-gray-500">
            Manage doctors, staff and admins
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium"
        >
          + Create New User
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-gray-500">Total Users</p>
          <h3 className="text-3xl font-bold">
            {users.length}
          </h3>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-gray-500">Doctors</p>
          <h3 className="text-3xl font-bold">
            {
              users.filter(
                (u) => u.role === "Doctor"
              ).length
            }
          </h3>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-gray-500">Staff</p>
          <h3 className="text-3xl font-bold">
            {
              users.filter(
                (u) => u.role === "Staff"
              ).length
            }
          </h3>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-gray-500">Admins</p>
          <h3 className="text-3xl font-bold">
            {
              users.filter(
                (u) => u.role === "Admin"
              ).length
            }
          </h3>
        </div>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-2xl rounded-2xl p-6">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold">
                Create New User
              </h2>

              <button
                onClick={() => setShowForm(false)}
                className="text-gray-500 text-xl"
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <input
                type="text"
                placeholder="Full Name"
                required
                className="border rounded-lg px-3 py-3"
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
              />

              <input
                type="email"
                placeholder="Email"
                required
                className="border rounded-lg px-3 py-3"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Phone"
                className="border rounded-lg px-3 py-3"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    phone: e.target.value,
                  })
                }
              />

              <select
                className="border rounded-lg px-3 py-3"
                value={formData.role}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    role: e.target.value,
                  })
                }
              >
                <option>Doctor</option>
                <option>Staff</option>
                <option>Admin</option>
                <option>Receptionist</option>
              </select>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl"
                >
                  Create User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Filter */}
      <div className="flex justify-between items-center">
        <h2 className="font-semibold text-lg">
          Existing Users
        </h2>

        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="border rounded-lg px-4 py-2"
        >
          <option>All</option>
          <option>Doctor</option>
          <option>Staff</option>
          <option>Admin</option>
          <option>Receptionist</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white border rounded-xl">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left p-4">User ID</th>
              <th className="text-left p-4">Name</th>
              <th className="text-left p-4">Email</th>
              <th className="text-left p-4">Role</th>
              <th className="text-left p-4">Password</th>
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr
                key={user.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4 font-medium">
                  {user.id}
                </td>

                <td className="p-4">{user.name}</td>

                <td className="p-4">
                  {user.email}
                </td>

                <td className="p-4">
                  {user.role}
                </td>

                <td className="p-4 font-mono">
                  {user.password}
                </td>

                <td className="p-4">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg">
                    {user.status}
                  </span>
                </td>

                <td className="p-4">
                  <button className="text-blue-600 mr-3">
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(user.id)
                    }
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}