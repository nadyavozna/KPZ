import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import type { FunctionComponent } from "./common/types";
import type { TanstackRouter } from "./main";

import { useAuth } from "./store/auth";

const queryClient = new QueryClient({
	defaultOptions: { queries: { retry: false } },
});

useAuth.subscribe((current, previous) => {
	if (!current.token && previous.token) queryClient.clear();
});

type AppProps = { router: TanstackRouter };

const App = ({ router }: AppProps): FunctionComponent => {
	return (
		<QueryClientProvider client={queryClient}>
			<RouterProvider router={router} />
		</QueryClientProvider>
	);
};

export default App;
