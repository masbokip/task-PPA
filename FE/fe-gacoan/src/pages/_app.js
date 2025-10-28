// import "@/styles/globals.css";

// export default function App({ Component, pageProps }) {
//   return <Component {...pageProps} />;
// }

import DefaultLayout from "../../Components/DefaultLayout";
import "@/styles/globals.css";
import { useRouter } from 'next/router';

 function App({ Component, pageProps }) {
  const router = useRouter();
  return (
    <>
     {router.pathname === '/' ? (
        <Component {...pageProps} />
      ) : (
          <DefaultLayout>
              <Component {...pageProps} />
          </DefaultLayout>
      )}
     </>
   
  );
}
export default App;