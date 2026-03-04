import Image from "next/image";
import styles from "../../styles/home.module.scss";
import { Images } from "../../themes";
import { PageButton } from "../../components";
import Link from "next/link";

export default function UpdatedContestRules() {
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
          <h1>Jansanity Playoff Challenge Contest Rules</h1>
          <div className={`${styles.content}`}>
          <p><b>Eligibility:</b></p>
          <div>
            <ol className={`${styles.ol}`}>
              <li>Employees, agents, successors, and assignees of Road to Jansanity, its advertising agencies, and promotional companies involved in this Promotion, as well as family and household members of the same, shall be ineligible to participate in the Promotion and shall be ineligible for any prize covered herein.</li>
              <li>Limit One entry per person.</li>
              <li>Entry must be submitted with person&apos;s with Name, email, and 2FA using phone number.</li>
              <li>A winner is defined as a person who successfully predicts the 12 colleges that enter the end of season tournament as well as pick the winning team of the tournament.</li>
              <li>A person who successfully makes those predictions will win the grand prize or split the grand prize equally in the event of multiple winners.</li>
              <li>The entry must be submitted by 8/24/2024 before 9am EST on that date.</li>
              <li>There will be no fee to submit an entry.</li>
              <li>In the event of multiple winners, the present-day cash value of the $1,000,000 annuity will be split between the multiple winners.</li>
              <li>There are no tie-breaking procedures.</li>
              <li>Winners will be notified by Wednesday January 22, 2025, two days following the National Championship game.</li>
              <li> In the event of no winner no cash prize will be paid.</li>
            </ol>
          </div>
          <p><b>Use of Winner&apos;s Information:</b><br />
           Names and likenesses of Promotion winner(s) may be used by Sponsor and Sponsor&apos;s designee(s) for promotional purposes without further compensation to Sponsor or the Promotion winner(s).</p>
          <p><b>Conditions:</b><br />
           All copyright, trademark, and other intellectual property rights currently owned or created by the Sponsor shall remain the property of the respective owner or creator.</p>
          <p><b>Dispute Resolution:</b><br />
          This contract shall be governed by and construed under the laws of the state of Utah without regards to any conflicts of laws principles. Sponsor agrees that any dispute arising under this contract shall be resolved by binding arbitration pursuant to the expedited rules of JAMS. The site of such arbitration shall be Salt Lake City, Utah.</p>
          <p><b>General Provisions:</b><br />
          This contract, including exhibits and attachments, represents the entire final agreement between Sponsor and entrant.</p>

          <p><b>Feedback:</b><br />
          To provide feedback, comments, or concerns regarding this contact, please email info@roadtojansanity.com.</p>
          </div>

          <PageButton text="Start Contest" wrapperClassName={`${styles.buttonWrapper}`} href="/signup"/>
      </div>
    </div>
  );
}
