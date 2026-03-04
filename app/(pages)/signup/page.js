"use client"
import styles from "../../styles/signup.module.scss";
import { PageButton, InputField } from "../../components";
import { useRouter } from 'next/navigation';
import { usePredictionStore } from "../../zustand/predictions";
import { fetcher } from "../../lib/api";
import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Link from "next/link";
import Image from "next/image";
import { Images } from "../../themes";

// Define the validation schema using Yup
const validationSchema = Yup.object().shape({
  fullName: Yup.string().required("Full Name is required"),
  email: Yup.string().email("Invalid email format").required("Email is required"),
  phone: Yup.string().required("Phone number is required").matches(/^\+?[0-9]+$/, "Phone number must be numeric").min(10, "Phone number must be at least 10 digits").max(15, "Phone number must be at most 15 digits"),
});

export default function Signup() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const user = usePredictionStore((state) => state.user);
  const setUser = usePredictionStore((state) => state.setUser);
  const userImage = usePredictionStore((state) => state.userImage);
  const setUserImage = usePredictionStore((state) => state.setUserImage);

  const initialValues = {
    fullName: '',
    email: '',
    phone: '',
    file: null,
  };

  const onSubmit = async (values, { setSubmitting, setErrors }) => {
    setIsLoading(true);
    const { fullName, email, phone } = values;
    
    let user = {
      fullName: fullName,
      email: email,
      phone: phone,
      verified: false,
    };

    setUser(user);
    const userExist = await checkUserExist(user);
    console.log();
    if(userExist.data.length > 0){
      if(userExist.data[0].attributes.email == user.email){
        setErrors({ email: `Email already exist.` }); // Set the error for the phone field
      }
      if(userExist.data[0].attributes.phone == user.phone){
        setErrors({ phone: `Phone Number already exist.` }); // Set the error for the phone field
      }
      setIsLoading(false);
      setSubmitting(false);
    }else{
      router.push('/select-teams');
      // try {
      //   const data = await sendVerificationCode(phone);
      //   console.log('Verification code sent:', data);
      //   setIsLoading(false);
      //   setSubmitting(false);
      //   router.push('/otp-verification');
      // } catch (error) {
      //   setIsLoading(false);
      //   setSubmitting(false);
      //   setErrors({ phone: `${error.message}. Please try again or check number.` }); // Set the error for the phone field
      //   console.log('Error sending verification code:', error.message);
      // }
    }

  };

  const checkUserExist = async (user) => {
    const encodedPhone = encodeURIComponent(user.phone);
    const response = await fetcher(`${process.env.NEXT_PUBLIC_STRAPI_URL}/prediction-entries?filters[$or][0][email][$eq]=${user.email}&filters[$or][1][phone][$eq]=${encodedPhone}`);
    return response;
  };

  // Function to send verification code
  const sendVerificationCode = async (phoneNumber) => {
    try {
      const response = await fetcher(`${process.env.NEXT_PUBLIC_STRAPI_URL}/verification/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phoneNumber }),
      });

      if (!response.success) {
        throw new Error('Failed to send verify code');
      }

      const data = response.message;
      console.log('Verification code sent:', data);
      return data;
    } catch (error) {
      console.error('Error sending verification code:', error);
      throw error;
    }
  };


  const onFileUpload = (file) => {
    let newImage = userImage;
    if (file) {
      const reader = new FileReader();
      reader.onload = async () => {
        newImage = reader.result;
        setUserImage(newImage);
      };
      reader.readAsDataURL(file);
    }
  }

  return (
    <div className={`${styles.signupScreen}`}>
      <div className={`${styles.contentWrapper} m-auto d-flex justify-content-center align-items-center`}>
        <div className={`${styles.mainLogoWrapper} w-100 d-flex align-items-center`}>
          <Link href="/">
            <Image 
              src={Images.Logo}
              className={`${styles.logo}`}
              alt="Logo"
              />
          </Link>
        </div>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={onSubmit}
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form autoComplete="off" className={`${styles.form} w-100 d-flex flex-column justify-content-center align-items-center`}>
                {/* <InputField 
                type="file" 
                accept="image/*" 
                file 
                label="Upload Picture" 
                id="file" 
                name="file" 
                onChange={(event) => {
                  setFieldValue("file", event.currentTarget.files[0])
                  onFileUpload(event.currentTarget.files[0]);
                }}
                /> */}
                <div className={`w-100`}>
                  <InputField 
                    label="Full Name" 
                    id="fullName" 
                    name="fullName"
                    onChange={(event) => {
                      setFieldValue("fullName", event.currentTarget.value);
                    }}
                  />
                  <ErrorMessage name="fullName" component="div" className="error" />
                </div>
                <div className={`w-100`}>
                  <InputField 
                    label="Email Address" 
                    type="email" 
                    id="email" 
                    name="email"
                    onChange={(event) => {
                      setFieldValue("email", event.currentTarget.value);
                    }}
                  />
                  <ErrorMessage name="email" component="div" className="error" />
                </div>
                <div className={`w-100`}>
                  <InputField
                    label="Phone Number" 
                    type="phone" 
                    id="phone" 
                    name="phone"
                    onChange={(phone) => {
                      setFieldValue("phone", `+${phone}`);
                    }}
                  />
                  <ErrorMessage name="phone" component="div" className="error" />
                </div>

              <PageButton asButton={true} type="submit" loading={isLoading || isSubmitting} disabled={isLoading || isSubmitting} />
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
