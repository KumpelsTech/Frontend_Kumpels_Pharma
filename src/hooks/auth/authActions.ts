export const enum AuthActionEnum {
  LOG_IN = 'LOG_IN',
  LOG_OUT = 'LOG_OUT',
};

export type AuthAction = {
  type: AuthActionEnum.LOG_IN,
  payload: {
    authTokenAccess: string;
    id?: string;
    role?: string[];
    permissions?: string[];
    name?: string;
  }
} | {
  type: AuthActionEnum.LOG_OUT,
  payload: null,
}
