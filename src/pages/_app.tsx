import "react-toastify/dist/ReactToastify.css";
import "primereact/resources/themes/lara-light-indigo/theme.css"; //theme
import "primereact/resources/primereact.min.css"; //core css
import "primeicons/primeicons.css";
import "@/styles/globals.css";
import "antd/dist/reset.css"; // for Ant Design v5+

import type { AppProps } from "next/app";

import Providers from "@/components/providers/providers";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Providers>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="icon" href="/favicon.ico" />
      <main className="m-4">
        <Component {...pageProps} />
      </main>
    </Providers>
  );
}
