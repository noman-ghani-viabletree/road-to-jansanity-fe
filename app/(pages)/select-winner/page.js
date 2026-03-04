"use client"
import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "../../styles/selectWinner.module.scss";
import { Images } from "../../themes";
import { PageButton } from "../../components";
import { useRouter } from 'next/navigation'
import { usePredictionStore } from "../../zustand/predictions";
import { fetcher } from "../../lib/api";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import Link from "next/link";

export default function SelectWinner() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(false);
    const user = usePredictionStore((state) => state.user);
    const userImage = usePredictionStore((state) => state.userImage);
    const selectedTeams = usePredictionStore((state) => state.selectedTeams);

    const selectedWinner = usePredictionStore((state) => state.selectedWinner);
    const setSelectedWinner = usePredictionStore((state) => state.setSelectedWinner);

    const first6Teams = selectedTeams.slice(0, 6);
    const second6Teams = selectedTeams.slice(6);

    const [disabledNext, setDisabledNext] = useState(!selectedWinner.team_id);

    const setPDF = usePredictionStore((state) => state.setPDF);
    
    // useEffect(() => {
        
          
    //     updateTeams();
    // }, [])

    // const getTeamsByConference = async (id) => {
    //     const response = await fetcher(`${process.env.NEXT_PUBLIC_STRAPI_URL}/teams?populate=*&pagination[pageSize]=${300}&pagination[page]=${1}`);
    //     return response;
    // };
    
    // const updateTeams = async () => {
    //     try {
    //       // Get all team entries
    //       const responseTeams = await getTeamsByConference();
    //       const teams = responseTeams.data;
    
    //       console.log(teams);
    
    //       // Update each team entry with the default city value
    //       for (const team of teams) {
    //         const updatedTeam = {
    //             data: {
    //                 city: 'Default City', // Replace 'Default City' with your desired default value
    //             }
    //         };
    
    //         await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/teams/${team.id}`, {
    //           method: 'PUT',
    //           headers: {
    //             'Content-Type': 'application/json',
    //           },
    //           body: JSON.stringify(updatedTeam),
    //         });
    //       }
    
    //       console.log('All teams updated successfully.');
    //     } catch (error) {
    //       console.error('Error updating teams:', error);
    //     }
    // };
    
    
    const generatePDF = async () => {
        const pdf = await generatePDFBase();
        const pdfBlob = pdf.output("blob");

        // Upload the PDF blob to Strapi
        const result = await uploadPDFToStrapi(pdfBlob);
        if(result.length > 0){
            console.log(result[0].url);
            setPDF(result[0].url);
        }
    };

    const downloadPDF = async () => {
        const pdf = await generatePDFBase();
        pdf.save();
    }

    const generatePDFBase = async () => {
        const input = document.getElementById("pdfContent");
        // input.classList.add("overflow-hidden");
        const clone = input.cloneNode(true);

        clone.classList.add("pdfCapture");
        document.body.appendChild(clone);

        // Allow the styles to be applied
        await new Promise((resolve) => setTimeout(resolve, 50));

        const canvas = await html2canvas(clone, {
            scale: 1.7,
            useCORS: true,
            logging: false,
            scrollX: 0,
            scrollY: 0,
            windowWidth: clone.scrollWidth,
            windowHeight: clone.scrollHeight,
        });

        const imgData = canvas.toDataURL("image/jpeg", 0.4);
        const pdf = new jsPDF("l", "mm", [290, 210]);
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight);
        
        // Clean up the cloned element
        document.body.removeChild(clone);

        return pdf;
    }

    const uploadPDFToStrapi = async (pdfBlob) => {

        const formData = new FormData();
        formData.append("files", pdfBlob, `jansanity-${Date.now()}.pdf`);

        try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/upload`, {
            method: "POST",
            body: formData,
        });

        if (!response.ok) {
            throw new Error("Failed to upload PDF to Strapi");
        }

        const result = await response.json();
        return result;
        } catch (error) {
        console.error("Error uploading PDF:", error);
        }
    };

    const handleSubmit = async (selectedWinner) => {
        setIsLoading(true);
        try {

            const generatedPDF = await generatePDF(); // Wait for the pdf upload to complete
            // const imageRes = await uploadImage1(); // Wait for the image upload to complete
            
            const predictionEntryData = {
                full_name: user.fullName,
                email: user.email,
                phone: user.phone,
                selected_teams: selectedTeams.map(team => team.team_id),
                winner_team: selectedWinner.team_id,
                image: null
            };
            const data = await savePredictionEntry(predictionEntryData);
            setIsLoading(false);
            console.log(data);
            if(!data.success){
                setError(true);
            }else{
                router.push('/winner-prediction');
            }
        } catch (error) {
            console.error('Error handling submit:', error);
        }
    };
    // const handleSubmit = async (selectedWinner) => {
    //     downloadPDF();
    // }

    // Function to save prediction entry data
    const savePredictionEntry = async (predictionEntryData) => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/prediction-entries`, {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json'
                },
                body: JSON.stringify({ data: predictionEntryData })
            });
        
            if (!response.ok && !('data' in response)) {
                return {success: false};
            }
        
            const data = await response.json();
            return {success: true, ...data};
            
        } catch (error) {
            setError(true);
            return error;
        }
    };

    const uploadImage1 = async () => {
        if(userImage){

            try {
                const base64Image = userImage;
                // Convert the base64 string to a Blob object
                const matches = base64Image.match(/^data:image\/([A-Za-z]+);base64,/);
                const imageType = matches[1];
                const byteCharacters = atob(base64Image.split(',')[1]);
                const byteNumbers = new Array(byteCharacters.length);
                for (let i = 0; i < byteCharacters.length; i++) {
                    byteNumbers[i] = byteCharacters.charCodeAt(i);
                }
                const byteArray = new Uint8Array(byteNumbers);
                const blob = new Blob([byteArray], { type: `image/${imageType}` });
        
                // Create a FormData object and append the blob data
                const formData = new FormData();
                formData.append('files', blob, `image-${Date.now()}.${imageType}`);
        
                // Make an HTTP POST request to upload the image to Strapi
                const response = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/upload`, {
                    method: 'POST',
                    body: formData,
                });
                if (!response.ok) {
                    throw new Error('Failed to upload image.');
                }
        
                const data = await response.json();
                setIsLoading(false);
                return data;
            } catch (error) {
                setIsLoading(false);
                console.error('Error uploading image:', error);
                setError(true);
                throw error; // Rethrow the error to be caught by the caller
            }
        }
    };

    const handleSelectTeam = (res) => {
        if(selectedWinner && selectedWinner.team_id == res.team_id){
            setSelectedWinner({team_id: null});
            setDisabledNext(true);
        }else{
            setSelectedWinner(res);
            setDisabledNext(false);
        }
    }

    return (
        <div className={`${styles.selectTeamScreen} w-100`}>
            <div className={`prediction-container ${styles.contentWrapper}`}>
                <div className={`w-100 text-center`}>
                    <h1>Select Winner</h1>
                    <div className={`pdf-content ${styles.pdfContent}`}>
                        <img 
                            src="logo.png"
                            alt="Logo"
                            className={`logo ${styles.pdfLogo}`}
                        />
                        <h4><Link href="https://www.roadtojansanity.com" target="_blank">www.roadtojansanity.com</Link></h4>
                    </div>
                </div>
                <div className={`${styles.mainWrapper} d-flex justify-content-between`}>
                    <div className={`${styles.teamsWrapper} position-relative d-flex flex-column justify-content-between align-items-center`}>
                        {first6Teams.map((res, idx) => {
                            return(
                                <div key={idx} className={`team ${styles.team} ${(selectedWinner?.team_id == res.team_id) ? styles.selected : "" } position-relative`} onClick={() => handleSelectTeam(res)}>
                                    <div className={`${styles.teamImgWrap}`}>
                                        <img 
                                        src={res.team_data.logo.data ? res.team_data.logo.data.attributes.url : "https://res.cloudinary.com/domhyiozd/image/upload/v1715969390/placeholder_1f8e8727f2.jpg"}
                                        alt={res.team_data.name}
                                        className={`${styles.teamImg}`}
                                        />
                                    </div>
                                    <p className={`${styles.teamName}`}>{res.team_data.name}</p>
                                </div>
                            )
                        })}
                    </div>
                    <div className={`winnerBoxWrapper ${styles.winnerBoxWrapper} d-flex flex-column justify-content-between`}>
                        {selectedWinner.team_id == null ? 
                            <div className={`${styles.winnerBox} d-flex justify-content-between align-items-center text-center`}>
                                <h2>Please Select Any one  Team</h2>
                            </div>
                        :
                            <div className={`selectedWinner ${styles.selectedWinner} text-center`}>
                                <img 
                                    src={selectedWinner?.team_data.logo.data ? selectedWinner?.team_data.logo.data.attributes.url : "https://res.cloudinary.com/domhyiozd/image/upload/v1715969390/placeholder_1f8e8727f2.jpg"}
                                    alt={selectedWinner?.team_data.name}
                                    className={`winnerImg ${styles.teamImg}`}
                                />
                                <p className={`winnerName ${styles.winnerName}`}>{selectedWinner.team_data.name}</p>
                            </div>
                        }
                        <div className={`downloadWrapper w-100 d-flex justify-content-center`}>
                            <PageButton asButton={true} wrapperClassName={`${styles.btnWinnerScreen}`} onClick={() => handleSubmit(selectedWinner)} loading={isLoading} disabled={isLoading || disabledNext}/>
                        </div>
                    </div>
                    <div className={`${styles.teamsWrapper} position-relative d-flex flex-column justify-content-between align-items-center`}>
                        {second6Teams.map((res, idx) => {
                            return(
                                <div key={idx} className={`team ${styles.team} ${(selectedWinner?.team_id == res.team_id) ? styles.selected : "" } position-relative`} onClick={() => handleSelectTeam(res)}>
                                    <div className={`${styles.teamImgWrap}`}>
                                        <img 
                                        src={res.team_data.logo.data ? res.team_data.logo.data.attributes.url : "https://res.cloudinary.com/domhyiozd/image/upload/v1715969390/placeholder_1f8e8727f2.jpg"}
                                        alt={res.team_data.name}
                                        className={`${styles.teamImg}`}
                                        />
                                    </div>
                                    <p className={`${styles.teamName}`}>{res.team_data.name}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
                {error && <p className="error m-auto">Something went wrong. Please try again.</p>}
            </div>
        </div>
    );
}
