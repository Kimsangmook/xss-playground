import { GraphQLScalarType, Kind } from "graphql";

const parseHttpUrl = (value: unknown) => {
  const url = new URL(String(value));
  if (url.protocol !== "https:" && url.protocol !== "http:")
    throw new TypeError("HttpUrl must use http or https");
  return url.href;
};

export const HttpUrl = new GraphQLScalarType({
  name: "HttpUrl",
  serialize: value => value,
  parseValue: parseHttpUrl,
  parseLiteral: node =>
    parseHttpUrl(node.kind === Kind.STRING ? node.value : null),
});

export const HTML = new GraphQLScalarType({
  name: "HTML",
  description: "A fragment of HTML",
  serialize: value => String(value),
  parseValue: value => String(value),
  parseLiteral: node => (node.kind === Kind.STRING ? node.value : null),
});
