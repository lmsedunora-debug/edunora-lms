'use client'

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
          darkLogoPath="/images/logo/oracle-logo.jpeg"
          lightLogoPath="/images/logo/oracle-logo.jpeg"
        />
        <HomeIntro/>
        <HomeServices/>
        <HomeNumbers/>
        <HomeContact/>
        <HomeFooter/>
      </div>
    );
  }