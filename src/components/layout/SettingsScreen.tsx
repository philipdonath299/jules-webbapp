"use client";

import { useMomentumStore } from "@/store/useMomentumStore";
import { AppleCard } from "@/components/ui/AppleCard";
import { NativeToggle } from "@/components/ui/NativeToggle";
import { ChevronRight, Bell, Shield, Moon, CircleHelp, User, LogOut, LucideIcon } from "lucide-react";

interface MenuItem {
  id: string;
  icon: LucideIcon;
  label: string;
  color: string;
  value?: string;
  type?: 'toggle';
  isOn?: boolean;
  iconColor?: string;
  action?: () => void;
}

interface MenuGroup {
  title: string;
  items: MenuItem[];
}

export const SettingsScreen = () => {
  const user = useMomentumStore(state => state.user);
  const updateUser = useMomentumStore(state => state.updateUser);
  const resetAllStore = useMomentumStore(state => state.resetAll);

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all data?")) {
        resetAllStore();
        window.location.reload();
    }
  };

  const menuGroups: MenuGroup[] = [
    {
      title: "Account",
      items: [
        { id: 'profile', icon: User, label: "Profile", value: user.name, color: "bg-ios-blue" },
        { id: 'premium', icon: Shield, label: "Momentum Pro", value: user.isPremium ? "Active" : "Upgrade", color: "bg-ios-yellow", iconColor: "text-black" },
      ]
    },
    {
      title: "Preferences",
      items: [
        { id: 'notifications', icon: Bell, label: "Notifications", type: "toggle", isOn: user.notificationsEnabled, color: "bg-ios-red" },
        { id: 'darkmode', icon: Moon, label: "Dark Mode", value: "System", color: "bg-black" },
      ]
    },
    {
      title: "Support",
      items: [
        { id: 'help', icon: CircleHelp, label: "Help Center", color: "bg-ios-gray" },
        { id: 'logout', icon: LogOut, label: "Reset Data", color: "bg-ios-red", action: handleReset },
      ]
    }
  ];

  return (
    <div className="px-6 py-4 space-y-8 max-w-md mx-auto">
      <header className="pt-8">
        <h1 className="text-3xl font-bold">Settings</h1>
      </header>

      <div className="space-y-8">
        {menuGroups.map((group) => (
          <div key={group.title} className="space-y-2">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">
              {group.title}
            </h2>
            <AppleCard className="divide-y divide-gray-100 dark:divide-gray-800">
              {group.items.map((item) => (
                <div
                  key={item.id}
                  className="p-4 flex items-center justify-between active:bg-gray-50 dark:active:bg-gray-800/50 transition-colors cursor-pointer"
                  onClick={item.action}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 ${item.color} rounded-lg flex items-center justify-center text-white`}>
                      <item.icon size={18} className={item.iconColor} />
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </div>

                  <div className="flex items-center space-x-2 text-gray-400">
                    {item.type === 'toggle' ? (
                      <NativeToggle
                        isOn={item.isOn || false}
                        onToggle={(val) => updateUser({ notificationsEnabled: val })}
                      />
                    ) : (
                      <>
                        {item.value && <span className="text-sm">{item.value}</span>}
                        <ChevronRight size={18} />
                      </>
                    )}
                  </div>
                </div>
              ))}
            </AppleCard>
          </div>
        ))}
      </div>

      <div className="text-center py-4">
        <p className="text-xs text-gray-400">Momentum v1.0.0 (Build 2024)</p>
      </div>
    </div>
  );
};
