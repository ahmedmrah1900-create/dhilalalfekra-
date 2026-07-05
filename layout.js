import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  metadataBase: new URL("https://dhilal-fikra.com"), // غيّر هذا لدومينك الفعلي بعد النشر
  title: {
    default: "ظلال الفكرة — مجلة فكرية وأدبية",
    template: "%s"
  },
  description: "مجلة فصلية تنشر في الفلسفة والأدب والنقد الفكري.",
  openGraph: {
    siteName: "ظلال الفكرة",
    locale: "ar_AR",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="font-body leading-relaxed">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
