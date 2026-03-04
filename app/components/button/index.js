import styles from "../../styles/button.module.scss";
import Link from "next/link";
import { Button } from "react-bootstrap";

const PageButton = ({loading, wrapperClassName, className, text, href, asButton = false, type, disabled = false , ...rest}) => {
  return (
    <div className={`${styles.pageButtonWrap} ${wrapperClassName}`} style={disabled ? {background: "#4B4B4B"} : {}}>
      {asButton ? 
        <Button type={type} href={href} className={`${styles.pageButton} ${className}`} disabled={disabled} {...rest}>
          {text ? text : "Continue" } 
        </Button>
      : 
        <Link href={href} className={`${styles.pageButton} ${className}`} disabled={disabled} {...rest}>
          {text ? text : "Continue" }
        </Link>
      }
      {loading &&
        <span className={`${styles.btnRing}`}></span>
      }
    </div>
  );
}

export default PageButton;