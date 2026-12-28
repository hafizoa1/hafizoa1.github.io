import "@fontsource-variable/rubik";
import "./globals.css";
import StairTransition from "@/components/StairTransition";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: { default: "Hafiz Abdulkareem, software engineer", template: "%s | Hafiz Abdulkareem" },
  description:
    "Software engineer in London working in Java, Spring Boot, Python and SQL. Experience, projects and contact details.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <StairTransition />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
