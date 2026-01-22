"use client";

import { useState } from "react";
import { ProfileSidebar } from "@/components/features/profile/ProfileSidebar";
import { useToast } from "@/components/ui/toast-context";

// Placeholder components (will be implemented next)
const ProfileOverview = () => <div className="bg-white p-8 rounded-3xl border border-gray-100">Overview Component (Coming Soon)</div>;
const OrderHistoryList = () => <div className="bg-white p-8 rounded-3xl border border-gray-100">Order History Component (Coming Soon)</div>;
const AccountSettingsForm = () => <div className="bg-white p-8 rounded-3xl border border-gray-100">Settings Form Component (Coming Soon)</div>;
const AddressBook = () => <div className="bg-white p-8 rounded-3xl border border-gray-100">Address Book Component (Coming Soon)</div>;

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState("overview");

    return (
        <main className="min-h-screen bg-[#FDFBF9] pt-24 pb-20">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-extrabold text-slate-900 mb-8">My Profile</h1>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Sidebar */}
                    <div className="lg:col-span-3">
                        <ProfileSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-9">
                        {activeTab === "overview" && <ProfileOverview />}
                        {activeTab === "orders" && <OrderHistoryList />}
                        {activeTab === "settings" && <AccountSettingsForm />}
                        {activeTab === "address" && <AddressBook />}
                    </div>
                </div>
            </div>
        </main>
    );
}
