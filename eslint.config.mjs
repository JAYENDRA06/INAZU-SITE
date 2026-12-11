import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypeScript,
  // the Hairline kernel and figure are vendored classic scripts, served as-is
  { ignores: ["public/hairline/**", "design/**"] },
];

export default eslintConfig;
