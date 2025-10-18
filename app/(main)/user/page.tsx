"use client";

import React, { useState, useMemo } from "react";
import { User } from "../../../components/User/index";
import Sidebar from "@/components/layout/SideBar";
import Header from "@/components/layout/Header";
import UserFilters from "@/components/User/UserFilter";
import UserTable from "@/components/User/UserTable";
import UserDetailsModal from "@/components/User/UserDetailsModal";
import ConfirmActionModal from "@/components/User/ConfirmModal";

const mockUsers: User[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    role: "Customer",
    joinedOn: "2024-01-15",
    orders: 24,
    status: "Active",
    avatar:
      "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20a%20young%20woman%20with%20brown%20hair%20smiling%20warmly%20against%20a%20clean%20white%20background%20studio%20lighting%20modern%20portrait%20photography&width=80&height=80&seq=user1&orientation=squarish",
    lastOrderDate: "2024-10-10",
    lifetimeSpend: 1250.0,
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "michael.chen@email.com",
    phone: "+1 (555) 234-5678",
    role: "Vendor",
    joinedOn: "2024-02-20",
    orders: 156,
    status: "Active",
    avatar:
      "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20an%20asian%20man%20wearing%20business%20attire%20smiling%20confidently%20against%20a%20clean%20white%20background%20studio%20lighting%20modern%20portrait%20photography&width=80&height=80&seq=user2&orientation=squarish",
    lastOrderDate: "2024-10-12",
    lifetimeSpend: 8750.0,
  },
  {
    id: "3",
    name: "Emma Rodriguez",
    email: "emma.rodriguez@email.com",
    phone: "+1 (555) 345-6789",
    role: "Customer",
    joinedOn: "2024-03-10",
    orders: 8,
    status: "Suspended",
    avatar:
      "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20a%20hispanic%20woman%20with%20long%20dark%20hair%20smiling%20professionally%20against%20a%20clean%20white%20background%20studio%20lighting%20modern%20portrait%20photography&width=80&height=80&seq=user3&orientation=squarish",
    lastOrderDate: "2024-09-15",
    lifetimeSpend: 420.0,
  },
  {
    id: "4",
    name: "David Thompson",
    email: "david.thompson@email.com",
    phone: "+1 (555) 456-7890",
    role: "Vendor",
    joinedOn: "2024-01-05",
    orders: 89,
    status: "Active",
    avatar:
      "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20a%20middle%20aged%20man%20with%20beard%20wearing%20casual%20business%20shirt%20smiling%20warmly%20against%20a%20clean%20white%20background%20studio%20lighting%20modern%20portrait%20photography&width=80&height=80&seq=user4&orientation=squarish",
    lastOrderDate: "2024-10-11",
    lifetimeSpend: 5200.0,
  },
  {
    id: "5",
    name: "Lisa Park",
    email: "lisa.park@email.com",
    phone: "+1 (555) 567-8901",
    role: "Customer",
    joinedOn: "2024-04-22",
    orders: 15,
    status: "Active",
    avatar:
      "https://readdy.ai/api/search-image?query=professional%20headshot%20of%20a%20young%20korean%20woman%20with%20short%20black%20hair%20smiling%20brightly%20against%20a%20clean%20white%20background%20studio%20lighting%20modern%20portrait%20photography&width=80&height=80&seq=user5&orientation=squarish",
    lastOrderDate: "2024-10-08",
    lifetimeSpend: 890.0,
  },
];

const UserManagementPage: React.FC = () => {
  // State Management
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isDetailsModalVisible, setIsDetailsModalVisible] = useState(false);
  const [confirmModal, setConfirmModal] = useState<{
    visible: boolean;
    type: "suspend" | "delete";
    user: User | null;
  }>({ visible: false, type: "suspend", user: null });

  // Memoized filtering logic
  const filteredUsers = useMemo(() => {
    return mockUsers.filter((user) => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch =
        user.name.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower) ||
        user.phone.includes(searchTerm);
      const matchesRole = !roleFilter || user.role === roleFilter;
      const matchesStatus = !statusFilter || user.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [searchTerm, roleFilter, statusFilter]);

  // Event Handlers
  const handleViewDetails = (user: User) => {
    setSelectedUser(user);
    setIsDetailsModalVisible(true);
  };

  const handleSuspendUser = (user: User) => {
    setConfirmModal({ visible: true, type: "suspend", user });
  };

  const handleDeleteUser = (user: User) => {
    setConfirmModal({ visible: true, type: "delete", user });
  };

  const handleConfirmAction = () => {
    console.log(
      `Action: ${confirmModal.type} on user: ${confirmModal.user?.name}`
    );
    // Add actual API call logic here
    setConfirmModal({ visible: false, type: "suspend", user: null });
  };

  const closeConfirmModal = () => {
    setConfirmModal({ visible: false, type: "suspend", user: null });
  };

  return (
    <div className='flex h-screen bg-[#F5F2EA] font-sans'>
      <Sidebar />
      <div className='flex-1 flex flex-col overflow-y-auto'>
        <Header />
        <main className='flex-1 p-6 md:p-8'>
          <div className='max-w-7xl mx-auto'>
            <div className='mb-6'>
              <h1 className='text-3xl font-bold text-[#2B1810] mb-1'>
                User Management
              </h1>
              <p className='text-gray-600'>
                View, search, and manage all users on the platform.
              </p>
            </div>
            <UserFilters
              searchTerm={searchTerm}
              roleFilter={roleFilter}
              statusFilter={statusFilter}
              onSearchChange={setSearchTerm}
              onRoleChange={setRoleFilter}
              onStatusChange={setStatusFilter}
            />
            <UserTable
              users={filteredUsers}
              onView={handleViewDetails}
              onSuspend={handleSuspendUser}
              onDelete={handleDeleteUser}
            />
          </div>
        </main>
      </div>

      <UserDetailsModal
        user={selectedUser}
        visible={isDetailsModalVisible}
        onClose={() => setIsDetailsModalVisible(false)}
      />

      <ConfirmActionModal
        visible={confirmModal.visible}
        type={confirmModal.type}
        user={confirmModal.user}
        onConfirm={handleConfirmAction}
        onCancel={closeConfirmModal}
      />
    </div>
  );
};

export default UserManagementPage;
