'use client'
import Faq from "@/components/homeComponents/faq";
import HomeContact from "@/components/homeComponents/HomeContact";
import HomeFooter from "@/components/homeComponents/HomeFooter";
import HomeIntro from "@/components/homeComponents/HomeIntro";
import HomeNavbar from "@/components/homeComponents/HomeNav";
import HomeNumbers from "@/components/homeComponents/HomeNumber";
import HomeServices from "@/components/homeComponents/HomeServices";

export default function HomePage() {
    return (
      <div>
        <HomeNavbar
          theme="themeL"
          darkLogoPath="/images/homelogo.png"
          lightLogoPath="/images/homelogo.png"
        />
        <div className="p-4 sm:p-8">
        <HomeIntro/>
        <HomeServices/>
        <HomeNumbers/>
        <Faq/>
        <HomeContact/>  
        </div>      
        <HomeFooter/>
      </div>
    );
  }