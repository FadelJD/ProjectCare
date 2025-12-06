/* prettier-ignore-start */
/* eslint-disable */
/**
 * Generated server utility types.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 *
 * @module
 */

import type {
  ActionBuilder,
  HttpActionBuilder,
  MutationBuilder,
  QueryBuilder,
} from "convex/server";
import type { DataModel } from "./dataModel.js";
import type { GenericId } from "./api.js";

/**
 * A type helper for defining queries.
 *
 * Usage:
 * ```ts
 * export const myQuery = query({
 *   args: { myArg: v.string() },
 *   handler: async (ctx, args) => {
 *     // ...
 *   },
 * });
 * ```
 */
export type Query<Args, Output> = QueryBuilder<
  DataModel,
  "public",
  Args,
  Output
>;

/**
 * A type helper for defining mutations.
 *
 * Usage:
 * ```ts
 * export const myMutation = mutation({
 *   args: { myArg: v.string() },
 *   handler: async (ctx, args) => {
 *     // ...
 *   },
 * });
 * ```
 */
export type Mutation<Args, Output> = MutationBuilder<
  DataModel,
  "public",
  Args,
  Output
>;

/**
 * A type helper for defining actions.
 *
 * Usage:
 * ```ts
 * export const myAction = action({
 *   args: { myArg: v.string() },
 *   handler: async (ctx, args) => {
 *     // ...
 *   },
 * });
 * ```
 */
export type Action<Args, Output> = ActionBuilder<
  DataModel,
  "public",
  Args,
  Output
>;

/**
 * A type helper for defining HTTP actions.
 *
 * Usage:
 * ```ts
 * export const myHttpAction = httpAction(async (ctx, request) => {
 *   // ...
 * });
 * ```
 */
export type HttpAction = HttpActionBuilder<DataModel, "public">;

/**
 * A type helper for getting the data model type.
 */
export type DataModel = DataModel;

/**
 * A type helper for document IDs.
 */
export type Id<TableName extends keyof DataModel> = GenericId<TableName>;

/* prettier-ignore-end */


