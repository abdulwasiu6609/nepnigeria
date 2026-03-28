import Navbar from "@/app/components/navbar";
import "./globals.css";

export const metadata = {
  title: "nepnigeria",
  description:
    "Created by Techspance and powered by data from https://nep.rea.gov.ng",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={``}>
      <body className=" flex flex-col">
        <Navbar />
        {/* <br  />
        <br  /> */}
        {children}
      </body>
    </html>
  );
}
