interface ImportMetaEnv {
	readonly VITE_BASE_URL: string;
	readonly VITE_API_VERSION: string;
	readonly VITE_BASE_URL_ONTIME: string;
	readonly VITE_API_VERSION_ONTIME: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}