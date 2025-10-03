import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TabSwitcher from "@/components/TabSwitcher";
import ManagersContent from "@/components/ManagersContent";
import DonorsContent from "@/components/DonorsContent";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"managers" | "donors">("managers");

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        
        <div className="container mx-auto px-6">
          <TabSwitcher onTabChange={setActiveTab} />
          
          <div className="transition-all duration-300">
            {activeTab === "managers" ? <ManagersContent /> : <DonorsContent />}
          </div>
          
          <AboutSection />
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
