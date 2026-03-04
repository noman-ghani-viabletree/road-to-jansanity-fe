"use client"
import Image from "next/image";
import styles from "../../styles/winnerPrediction.module.scss";
import { Images } from "../../themes";
import { usePredictionStore } from "../../zustand/predictions";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { saveAs } from 'file-saver';
import { FacebookShareButton, LinkedinShareButton, TwitterShareButton } from "next-share";
import Link from "next/link";

export default function WinnerPrediction() {

    const selectedWinner = usePredictionStore((state) => state.selectedWinner);
    const user = usePredictionStore((state) => state.user);
    const pdf = usePredictionStore((state) => state.pdf);

    const selectedTeams = usePredictionStore((state) => state.selectedTeams);

    const first6Teams = selectedTeams.slice(0, 6);
    const second6Teams = selectedTeams.slice(6);
    

    const downloadPDF = async () => {
        const response = await fetch(pdf);
        const blob = await response.blob();
        saveAs(blob, `jansanity-${Date.now()}.pdf`);

    };

    return (
        <div className={`${styles.selectTeamScreen} w-100`}>
            <div className={`prediction-container ${styles.contentWrapper}`}>
                <div className={`w-100 text-center`}>
                    {/* <h1>Winner Prediction</h1> */}
                    <div className={`pdf-content ${styles.pdfContent}`}>
                        <Image 
                            src={Images.Logo}
                            alt="Logo"
                            className={`logo ${styles.pdfLogo}`}
                        />
                        <h4><Link href="https://www.roadtojansanity.com" target="_blank" className={styles.domain}>www.roadtojansanity.com</Link></h4>
                    </div>
                </div>
                <div className={`${styles.mainWrapper} d-flex justify-content-between`}>
                    <div className={`${styles.teamsWrapper} position-relative d-flex flex-column justify-content-between align-items-center`}>
                            {first6Teams.map((res, idx) => {
                                return(
                                    <div key={idx} className={`team ${styles.team} ${(selectedWinner?.team_id == res.team_id) ? styles.selected : "" } position-relative`}>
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
                        <div className={`${styles.selectedTeamArea} w-100 d-flex flex-column justify-content-center align-items-center`}>
                            <div className={`w-fit-content ${styles.winnerBoxWrapper}`}>
                                <div className={`w-fit-content ${styles.selectedWinner} d-flex flex-column justify-content-center align-items-center`}>
                                    <Image 
                                        src={(selectedWinner.team_id != null && selectedWinner.team_data.logo.data) ? selectedWinner.team_data.logo.data.attributes.url : "https://res.cloudinary.com/domhyiozd/image/upload/v1715969390/placeholder_1f8e8727f2.jpg"}
                                        alt={"Winner image"}
                                        className={`teamImg ${styles.teamImg}`}
                                        width={350}
                                        height={350}
                                    />
                                    <p className={`teamName ${styles.winnerName}`}>{selectedWinner.team_id != null ? selectedWinner.team_data.name : "Team Name"}</p>
                                </div>
                            </div>
                        </div>
                        <div className={`downloadWrapper d-flex ${styles.downloadWrapper} justify-content-between align-items-center`}>
                            {pdf && 
                                <>
                                    <div className={`d-flex ${styles.socialShareWrap}`}>
                                        <FacebookShareButton url={pdf}>
                                            <Image
                                            src={Images.Facebook}
                                            alt="Facebook"
                                            className={`${styles.socialIcon}`}
                                            />
                                        </FacebookShareButton>

                                        <LinkedinShareButton url={pdf}>
                                            <Image
                                            src={Images.Linkedin}
                                            alt="Linkedin"
                                            className={`${styles.socialIcon}`}
                                            />
                                        </LinkedinShareButton>
                                        <TwitterShareButton url={pdf}>
                                            <Image
                                            src={Images.Twitter}
                                            alt="Twitter"
                                            className={`${styles.socialIcon}`}
                                            />
                                        </TwitterShareButton>
                                    </div>
                                    <div className={`${styles.divider}`}></div>
                                </>
                            }
                            {/* <a href={pdf} className={`${styles.downloadBtn}`} download>Download PDF</a> */}
                            <button onClick={downloadPDF} className={`${styles.downloadBtn}`}>Download PDF</button>
                        </div>
                    </div>
                    <div className={`${styles.teamsWrapper} position-relative d-flex flex-column justify-content-between align-items-center`}>
                            {second6Teams.map((res, idx) => {
                                return(
                                    <div key={idx} className={`team ${styles.team} ${(selectedWinner?.team_id == res.team_id) ? styles.selected : "" } position-relative`}>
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
            </div>
        </div>
    );
}
