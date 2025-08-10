import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { useState } from "react";
import { ToastContainer } from "react-toastify";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

type ProviderProps = {
  children: React.ReactNode;
};

const Providers: React.FC<ProviderProps> = ({ children }) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: Infinity,
          },
        },
      })
  );
  return (
    <QueryClientProvider client={queryClient}>
      <ToastContainer />
      {children}

      {process.env.NEXT_PUBLIC_ENV !== "production" && <ReactQueryDevtools />}
    </QueryClientProvider>
  );
};
export default Providers;
