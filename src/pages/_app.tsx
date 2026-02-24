import { ChakraProvider } from "@chakra-ui/react";
import type { AppProps } from "next/app";
import { RecoilRoot } from "recoil";

import { theme } from "../chakra/theme";
import AppShell from "../components/Layout/AppShell";
import "../styles/globals.css";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <RecoilRoot>
      <ChakraProvider theme={theme}>
        <AppShell>
          <Component {...pageProps} />
        </AppShell>
      </ChakraProvider>
    </RecoilRoot>
  );
}

export default MyApp;
