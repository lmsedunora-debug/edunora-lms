'use client'

import HomeContact from "@/components/homeComponents/HomeContact";
import HomeFooter from "@/components/homeComponents/HomeFooter";
import HomeIntro from "@/components/homeComponents/homeIntro";
import HomeNavbar from "@/components/homeComponents/homeNav";
import HomeNumbers from "@/components/homeComponents/homeNumber";
import HomeServices from "@/components/homeComponents/homeServices";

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