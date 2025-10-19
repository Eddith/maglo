/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
import axios, { AxiosInstance } from "axios";
import Logpack from "logpack";
import { getCookie } from "@/actions/cookie-manager";

const isProduction = process.env.NODE_ENV === "production";

class AuthAxios {
  private static instance: AuthAxios;
  private _axios: AxiosInstance;

  private constructor() {
    if (AuthAxios.instance) {
      throw new Error(
        "Use .getInstance() function to access the axios instance."
      );
    }

    this._axios = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL,
    });

    this.initializeInterceptors();

    AuthAxios.instance = this;
  }

  public static getInstance(): AuthAxios {
    if (!AuthAxios.instance) {
      AuthAxios.instance = new AuthAxios();
    }
    return AuthAxios.instance;
  }

  public getAxios(): AxiosInstance {
    return this._axios;
  }

  private initializeInterceptors() {
    this._axios.interceptors.request.use(async (config) => {
      const pathname = config?.url!;
      const url = config?.baseURL + pathname;

      Logpack.warn(
        `[AUTH_AX: Int1: ${pathname}] Interceptor 1 is started: ${url}`,
        {
          display: !isProduction,
        }
      );

      Logpack.warn(
        `[AUTH_AX: Int1: ${pathname}] Access Token is being acquired from cookies.`,
        {
          display: !isProduction,
        }
      );
      const accessToken = (await getCookie("accesstoken"))?.value;

      if (accessToken) {
        Logpack.warn(`[AUTH_AX: Int1: ${pathname}] Access Token is found.`, {
          display: !isProduction,
        });
        Logpack.warn(
          `[AUTH_AX: Int1: ${pathname}] Length of Access Token: ${accessToken.length}`,
          {
            display: !isProduction,
          }
        );
      } else {
        Logpack.warn(
          `[AUTH_AX: Int1: ${pathname}] Access Token is not found.`,
          {
            display: !isProduction,
          }
        );
      }

      config.headers.Authorization = `Bearer ${accessToken}`;

      Logpack.warn(
        `[AUTH_AX: Int1: ${pathname}] Access Token is set to Authorization header.`,
        {
          display: !isProduction,
        }
      );

      return config;
    });
  }
}

export default AuthAxios;
