import { Poppins } from "next/font/google";
import "../styles/globals.scss";
import 'bootstrap/dist/css/bootstrap.min.css';

const poppins = Poppins({
  weight: ["100","200","300","400", "500", "600", "700", "800", "900"],
  subsets: ['latin']
});

export const metadata = {
  title: "Road To Jansanity",
  description: "1 Million Playoff Challenge",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&family=Quattrocento+Sans:wght@400;700&display=swap" />
      </head> */}
      <body className={poppins.className}>
        <main id="pdfContent" className={`main d-flex justify-content-center align-items-center`}>
          <div className={`main-inner-wrapper d-flex justify-content-center`}>
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
