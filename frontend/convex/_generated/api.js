/* prettier-ignore-start */
/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 *
 * @module
 */

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";
import type * as messages from "../messages.js";
import type * as nomadcare1 from "../nomadcare1.js";
import type * as nomadcare2 from "../nomadcare2.js";
import type * as patients from "../patients.js";

/**
 * A utility for referencing Convex functions in your app's API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
declare const fullApi: ApiFromModules<{
  messages: typeof messages;
  nomadcare1: typeof nomadcare1;
  nomadcare2: typeof nomadcare2;
  patients: typeof patients;
}>;
export type Api = FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

export const api: Api = fullApi as any;
export const internal: Api = fullApi as any;
/* prettier-ignore-end */


