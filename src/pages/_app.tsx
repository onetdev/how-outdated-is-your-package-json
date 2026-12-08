import type { AppProps } from 'next/app';
import type { FunctionComponent } from 'react';
import '@/styles/globals.css';

const AppMain: FunctionComponent<AppProps> = ({ Component, pageProps }) => (
  <Component {...pageProps} />
);

export default AppMain;
