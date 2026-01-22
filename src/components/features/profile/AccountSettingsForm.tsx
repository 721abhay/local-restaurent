"use client";

import { useToast } from "@/components/ui/toast-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AccountSettingsForm() {
    const { toast } = useToast();

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        toast("Profile updated successfully!", "success");
    };

    return (
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Account Settings</h2>

            <form onSubmit={handleSave} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-900">First Name</label>
                        <Input defaultValue="Alex" className="bg-gray-50 border-transparent focus:bg-white focus:border-primary/20" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-900">Last Name</label>
                        <Input defaultValue="Johnson" className="bg-gray-50 border-transparent focus:bg-white focus:border-primary/20" />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-900">Email Address</label>
                    <Input defaultValue="alex.johnson@example.com" type="email" className="bg-gray-50 border-transparent focus:bg-white focus:border-primary/20" />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-900">Phone Number</label>
                    <Input defaultValue="+1 (555) 0123-4567" type="tel" className="bg-gray-50 border-transparent focus:bg-white focus:border-primary/20" />
                </div>

                <div className="pt-6 flex justify-end">
                    <Button type="submit" className="bg-primary hover:bg-primary-hover text-white px-8 h-12 rounded-xl font-bold">
                        Save Changes
                    </Button>
                </div>
            </form>
        </div>
    );
}
