import Image from "next/image";
import styles from "../../styles/home.module.scss";
import { Images } from "../../themes";
import { PageButton } from "../../components";
import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <div className={`w-100 ${styles.privacyPolicyScreen} ${styles.homeScreen}`}>
      <div className={`${styles.logoWrapper} w-100 d-flex align-items-center`}>
        <Link href="/">
          <Image 
            src={Images.Logo}
            className={`${styles.logo}`}
            alt="Logo"
            />
        </Link>
      </div>
      <div className={`${styles.contentWrapper} m-auto w-100 d-flex justify-content-center flex-column`}>
          <h1>Jansanity Privacy Policy</h1>
          <div className={`${styles.content}`}>
            <p>This Privacy Policy describes how Road To Jansanity (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) collects, uses, and shares your personal information when you visit our website [www.roadtojansanity.com] (the &quot;Site&quot;).</p>

            <p><b>Information We Collect</b><br />
            - Personal Information: When you visit the Site, we may collect certain personal information, such as your name, email address, and phone number, when you voluntarily provide it to us through forms or inquiries on the Site.<br />
            - Usage Information: We may also collect non-personal information about your visit to the Site, such as your IP address, browser type, operating system, referral URLs, and pages visited, to analyze trends, administer the site, track user movements, and gather broad demographic information for aggregate use.</p>

            <p><b>How We Use Your Information</b><br />
            We may use the personal information we collect for the following purposes:<br />
            - To provide and maintain the Site;<br />
            - To respond to your inquiries, questions, and comments;<br />
            - To send you promotional information, newsletters, marketing communications, or other updates about our products and services, where you have provided your consent to receive such communications;<br />
            - To analyze and improve the Site and our services;<br />
            - To comply with legal obligations; and<br />
            - For any other purpose disclosed to you at the time we collect your information or otherwise with your consent</p>

            <p><b>Information Sharing and Disclosure</b><br />
            We may share your personal information with third-party service providers who assist us in operating our website, conducting our business, or servicing you, as long as those parties agree to keep this information confidential. We may also disclose your information when we believe release is appropriate to comply with the law, enforce our site policies, or protect ours or others&apos; rights, property, or safety.</p>

            <p><b>Your Choices</b><br />
            You can choose not to provide us with certain personal information, but this may limit your ability to access certain features of the Site or to receive services from us.</p>

            <p><b>Contact Us</b><br />
            If you have any questions about this Privacy Policy, or if you would like to exercise your rights regarding your personal information, please contact us at info@roadtojansanity.com.</p>

            <p><b>Changes to This Privacy Policy</b><br />
            We may update this Privacy Policy from time to time to reflect changes in our practices or applicable law. We encourage you to review this page periodically for the latest information on our privacy practices.<br />
            Last updated: 5/8/2024</p>
          </div>

          <PageButton text="Start Contest" wrapperClassName={`${styles.buttonWrapper}`} href="/updated-contest-rules"/>
      </div>
    </div>
  );
}
