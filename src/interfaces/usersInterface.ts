export interface userLogin {
	email: string;
	password: string;
}

export type SearchResponse = {
	respFormat: [{
		name?: string;
		identification?: string;
		code?: boolean;
	}]
}

export interface assignPharmacist {
	codeService: string;
	codeUser: string;
	status?: boolean;
}

export interface verifyAssign {
	assigned: boolean;
}