import Image from "next/image";
import styles from "../styles/home.module.scss";
import { Images } from "../themes";
import { PageButton } from "../components";
import Link from "next/link";

export default function Home() {
  return (
    <div className={`w-100 ${styles.homeScreen} ${styles.homeScreen2Col}`}>
      <div className={`${styles.mainLogoWrapper} w-100 d-flex align-items-center`}>
        <Link href="/">
          <Image 
            src={Images.Logo}
            className={`${styles.logo}`}
            alt="Logo"
            />
        </Link>
      </div>
      <div className={`${styles.contentWrapper} m-auto w-100 d-flex justify-content-center flex-column`}>
          {/* <h1>Jansanity Landing page intro</h1> */}
          <div className={`${styles.content}`}>
            <p>Welcome to The Road To Jansanity $1 Million Playoff Challenge!<br/>
            Here&apos;s your chance to showcase your college football expertise and compete for<br/>
            $1 million dollars<br/>
            So, how does it work?<br/>
            It&apos;s simple….<br/>
            You accurately pick the 12 playoff teams and eventual National Champion - you win $1M!<br/>
            Are you up for the challenge?<br/>
            Join us on The Road To Jansanity!</p>
          </div>

          <PageButton text="Start Contest" wrapperClassName={`${styles.buttonWrapper}`} href="/signup"/>
          <div className={`d-flex align-items-center ${styles.bottomLinks}`}>
            <p><Link href="/privacy-policy">Privacy Policy</Link></p>
            <span>|</span>
            <p><Link href="/updated-contest-rules">Contest Rules</Link></p>
          </div>
      </div>
    </div>
  );
}
