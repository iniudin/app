import db from '@/database/db';
import { relations } from '@/database/relations';
import SchemaBuilder from '@pothos/core';
import DrizzlePlugin from '@pothos/plugin-drizzle';
import { getTableConfig } from 'drizzle-orm/pg-core';
import WithInputPlugin from '@pothos/plugin-with-input';
import { DateResolver } from 'graphql-scalars';

type DrizzleRelations = typeof relations
export interface PothosTypes {
  Scalars: {
    Datetime: {
      Input: Date;
      Output: Date;
    };
  };
  DrizzleRelations: DrizzleRelations;
}

export const builder = new SchemaBuilder<PothosTypes>({
  plugins: [DrizzlePlugin, WithInputPlugin],
  drizzle: {
    getTableConfig:getTableConfig,
    relations,
    client:db,
  },
  withInput: {
    typeOptions: {
      name: ({ parentTypeName, fieldName }) => {
        const capitalizedFieldName = `${fieldName[0].toUpperCase()}${fieldName.slice(1)}`;
        if (parentTypeName === 'Query' || parentTypeName === 'Mutation') {
          return `${capitalizedFieldName}Input`;
        }
        return `${parentTypeName}${capitalizedFieldName}Input`;
      },
    }
  }
});

builder.addScalarType('Datetime', DateResolver);


builder.queryType({})
builder.mutationType({})
