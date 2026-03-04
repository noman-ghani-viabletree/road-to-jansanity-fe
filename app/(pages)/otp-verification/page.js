"use client"
import Image from "next/image";
import styles from "../../styles/otp.module.scss";
import { Images } from "../../themes";
import { InputField, PageButton } from "../../components";
import {Form} from "react-bootstrap";
import { useRouter } from 'next/navigation'
import Link from "next/link";
import { useRef, useState } from "react";
import { usePredictionStore } from "../../zustand/predictions";
import { fetcher } from "../../lib/api";

export default function OtpVerification() {
    const router = useRouter();
    const [otp, setOtp] = useState(['', '', '', '']); // Assuming you have 4 input fields for OTP
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(null);
    const [error, setError] = useState(null);
    const inputs = useRef([]);
    const setVerified = usePredictionStore((state) => state.setVerified)
    const user = usePredictionStore((state) => state.user)

    const handleOtpChange = (e, index) => {
        let value = e.target.value;
        setError(null)
        // Ensure only numeric characters are allowed
        let isValidInput = value.match(/[0-9]/);
    
        if (isValidInput) {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);
        }
    
        // // Move focus to the next input field on valid input
        if (e.key !== "Backspace" && isValidInput && index < otp.length - 1) {
            inputs.current[index + 1].focus();
        }
    
        // Move focus to the previous input field on pressing Backspace
        if (e.key === "Backspace" && index >= 0) {
            const newOtp = [...otp];
            newOtp[index] = "";
            setOtp(newOtp);
            console.log(index);
            if(index > 0){
                inputs.current[index - 1].focus();
            }
            
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        const otpCode = otp.join('');
        verifyCode(user.phone, otpCode)
        .then((data) => {
            setOtp(["","","",""]);
            setSuccess(data);
            setVerified(true);
            setIsLoading(false);
            router.push('/select-teams');
        })
        .catch((error) => {
            setError(error)
            setIsLoading(false);
            setOtp(["","","",""])
        });
    };

    // Function to verify code
    const verifyCode = async (phoneNumber, code) => {
        try {
        const response = await fetcher(`${process.env.NEXT_PUBLIC_STRAPI_URL}/verification/verify`, {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json',
            },
            body: JSON.stringify({ phoneNumber, code }),
        });
        // Check if the response status is successful
        if (!response.success) {
            throw new Error('Failed to verify code');
        }

        // Read the response body as text
        const data = await response.message;
        return data; // or parse the response if it's JSON: JSON.parse(data)
        } catch (error) {
            console.error('Error verifying code:', error);
            throw error;
        }
    };


    return (
        <div className={`${styles.otpScreen}`}>
        <div className={`${styles.contentWrapper} m-auto d-flex justify-content-center align-items-center flex-column`}>
            <h1>OTP Verification</h1>
            <div className={`${styles.otpContent}`}>
                <p>You’ll get an Phone Number. Please find the verification code</p>
                <p className={`${styles.otpNumber} d-flex justify-content-center`}>{user.phone || "+0 123 *** ****"} <Link href="/signup">Not You?</Link></p>
            </div>
            <Form className={`${styles.form} w-100 d-flex flex-column justify-content-center align-items-center`} onSubmit={handleSubmit}>
                <div className={`w-100 d-flex justify-content-center align-items-center ${styles.otpFieldsWrapper}`}>
                    
                {otp.map((value, index) => (
                    <input 
                        key={index} 
                        ref={(el) => (inputs.current[index] = el)}
                        type="text" 
                        placeholder="0" 
                        className={styles.otpField}
                        value={value}
                        onChange={(e) => handleOtpChange(e, index)}
                        onKeyUp={(e) => handleOtpChange(e, index)}
                        maxLength="1"
                    />
                ))}
                </div>
                {success &&
                    <p className={`success ${styles.error}`}>Verified Successfully.</p> 
                }
                {error &&
                    <p className={`error ${styles.error}`}>Invalid code. Please enter correct code.</p> 
                }
                <PageButton asButton={true} text="Verify" wrapperClassName={`${styles.buttonWrapper1}`} loading={isLoading} disabled={isLoading} />
            </Form>
        </div>
        </div>
    );
}
