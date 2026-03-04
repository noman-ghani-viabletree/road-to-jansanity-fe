"use client";
import styles from "../../styles/inputField.module.scss";
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import { usePredictionStore } from "../../zustand/predictions";

const InputField = ({label, type, wrapperClassName, labelClassName, id, className, value, placeholder = "Type Here", file = false, ...props}) => {

  const userImage = usePredictionStore((state) => state.userImage);

  return (
    <>
    <div className={`position-relative ${styles.inputFieldParent} ${file ? styles.fileWrapper: ""} ${wrapperClassName}`} style={file && userImage ? {backgroundImage: `url(${userImage})`} : {}}>
    
      {label && 
        <label htmlFor={id} className={`${styles.label} ${file ? styles.fileLabel: ""} ${labelClassName}`}>{label}</label>
      }
      {file ? 
        <input 
        type={type} 
        id={id} 
        className={`${className} ${styles.fileUploader}`} 
        value={value}
        name="files[]"
        accept="image/*"
        {...props}
        />
      :

      (type == "phone" ?
      <PhoneInput
      inputProps={{ name:'phone', required:true}}
      country={'us'}
      placeholder={placeholder}
      countryCodeEditable={false}
      className={`${className} ${styles.inputField}`}
      {...props}
      />
      :
      <input 
        type={type} 
        id={id} 
        className={`${className} ${styles.inputField}`} 
        placeholder={placeholder}
        {...props}
        />
      )
      }
    </div>
    </>
  );
}

export default InputField;