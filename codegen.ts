import type { CodegenConfig } from '@graphql-codegen/cli'

const config: CodegenConfig = {
  schema: 'http://localhost:3000/api',
  documents: ['graphql/**/*.graphql'],
  ignoreNoDocuments: true,
  generates: {
    'graphql/generated/': {
      preset: 'client-preset',
    },
  },
}

export default config
