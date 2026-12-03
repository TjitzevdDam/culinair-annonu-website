import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getDict } from "@/lib/dict";

export default function EnLayout({ children }: { children: React.ReactNode }) {
  const dict = getDict("en");
  return (
    <>
      {/* De root layout staat op nl-NL; Engelse pagina's krijgen hier de juiste taal. */}
      <script
        dangerouslySetInnerHTML={{
          __html: "document.documentElement.lang='en-GB'",
        }}
      />
      <Nav dict={dict} locale="en" />
      <main>{children}</main>
      <Footer dict={dict} locale="en" />
    </>
  );
}
