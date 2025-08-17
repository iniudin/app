import { useQuery, useLazyQuery, useMutation, type OperationVariables } from "@apollo/client";
import type { TypedDocumentNode as DocumentNode } from "@graphql-typed-document-node/core";

export function createUseQuery<
  TResult,
  TVariables extends OperationVariables
>(
  document: DocumentNode<TResult, TVariables>
) {
  return function useCustomQuery(options?: Parameters<typeof useQuery<TResult, TVariables>>[1]) {
    return useQuery<TResult, TVariables>(document, options);
  };
}

export function createUseLazyQuery<
  TResult,
  TVariables extends OperationVariables
>(
  document: DocumentNode<TResult, TVariables>
) {
  return function useCustomLazyQuery(options?: Parameters<typeof useLazyQuery<TResult, TVariables>>[1]) {
    return useLazyQuery<TResult, TVariables>(document, options);
  };
}


export function createUseMutation<
  TResult,
  TVariables extends OperationVariables
>(
  document: DocumentNode<TResult, TVariables>
) {
  return function useCustomMutation(options?: Parameters<typeof useMutation<TResult, TVariables>>[1]) {
    return useMutation<TResult, TVariables>(document, options);
  };
}