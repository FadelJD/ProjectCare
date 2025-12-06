/* prettier-ignore-start */
/* eslint-disable */
/**
 * Generated data model.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 *
 * @module
 */

import type { DataModelFromSchemaDefinition } from "convex/server";
import type { Document, Id, TableNames } from "./api.js";
import schema from "../schema.js";

/**
 * The names of all of your Convex tables.
 */
export type TableName = TableNames<DataModel>;

/**
 * The type of a document stored in Convex.
 */
export type Doc<TableName extends TableNames<DataModel>> = Document<
  DataModel,
  TableName
>;

/**
 * The `Id` type for a table.
 */
export type TableId<TableName extends TableNames<DataModel>> = Id<
  DataModel,
  TableName
>;

/**
 * A type describing your Convex data model.
 *
 * This type includes information about your tables and documents.
 */
export type DataModel = DataModelFromSchemaDefinition<typeof schema>;

/* prettier-ignore-end */


