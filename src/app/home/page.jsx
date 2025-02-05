'use client'

import Faq from "@/components/homeComponents/faq";
import FaqArab from "@/components/homeComponents/homeComponentsArab/FaqArab";
import HomeContactArab from "@/components/homeComponents/homeComponentsArab/HomeContactArab";
import HomeFooterArab from "@/components/homeComponents/homeComponentsArab/HomeFooterArab";
import HomeIntroArab from "@/components/homeComponents/homeComponentsArab/HomeIntroArab";
import HomeNavbarArab from "@/components/homeComponents/homeComponentsArab/HomeNavArab";
import HomeNumbersArab from "@/components/homeComponents/homeComponentsArab/HomeNumbersArab";
import HomeServicesArab from "@/components/homeComponents/homeComponentsArab/HomeServicesArab";
import HomeContact from "@/components/homeComponents/HomeContact";
import HomeFooter from "@/components/homeComponents/HomeFooter";
import HomeIntro from "@/components/homeComponents/HomeIntro";
import HomeNavbar from "@/components/homeComponents/HomeNav";
import HomeNumbers from "@/components/homeComponents/HomeNumber";
import HomeServices from "@/components/homeComponents/HomeServices";

export default function HomePage() {
    return (
      <div>
        <HomeNavbarArab
        theme="themeL"
        darkLogoPath="/images/logo/oracle-logo.png"
        lightLogoPath="/images/logo/oracle-logo.png"
        />
        <HomeIntroArab/>
        <HomeServicesArab/>
        <HomeNumbersArab/>
        <FaqArab/>
        <HomeContactArab/>
        <HomeFooterArab/>
      </div>
    );
  }