import React from 'react';
import ReactDOM from 'react-dom/client';
import { patchDomForTranslate } from './utils/patchDomForTranslate';
import './index.scss';
import App from './App';
import { ChakraProvider } from "@chakra-ui/react";

patchDomForTranslate();

ReactDOM.createRoot(document.getElementById('root')!).render(
<React.StrictMode>
	<ChakraProvider>
		<App />
	</ChakraProvider>
</React.StrictMode>
)
