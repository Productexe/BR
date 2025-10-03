import { useState } from "react";
import { Button } from "@/components/ui/button";

interface TabSwitcherProps {
  onTabChange: (tab: "managers" | "donors") => void;
}

export default function TabSwitcher({ onTabChange }: TabSwitcherProps) {
  const [activeTab, setActiveTab] = useState<"managers" | "donors">("managers");

  const handleTabClick = (tab: "managers" | "donors") => {
    setActiveTab(tab);
    onTabChange(tab);
  };

  return (
    <div className="flex justify-center py-12">
      <div className="inline-flex items-center gap-2 p-1 bg-muted rounded-lg" data-testid="container-tab-switcher">
        <Button
          variant={activeTab === "managers" ? "default" : "ghost"}
          size="default"
          onClick={() => handleTabClick("managers")}
          data-testid="button-tab-managers"
          className="transition-all duration-300"
        >
          For Campaign Managers
        </Button>
        <Button
          variant={activeTab === "donors" ? "default" : "ghost"}
          size="default"
          onClick={() => handleTabClick("donors")}
          data-testid="button-tab-donors"
          className="transition-all duration-300"
        >
          For Donors
        </Button>
      </div>
    </div>
  );
}
