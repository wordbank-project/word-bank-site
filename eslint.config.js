import tseslint from "typescript-eslint";
import astro from "eslint-plugin-astro";
import jsdoc from "eslint-plugin-jsdoc";

export default tseslint.config(
    {
        ignores: ["dist/**", ".astro/**", ".netlify/**", "public/**"],
    },
    ...tseslint.configs.recommended,
    // Reads .astro files, and checks each <script> as a file of its own (`Name.astro/*.ts`).
    ...astro.configs["flat/base"],
    {
        rules: {
            // Require braces on every if/for/while body, even single-statement ones.
            curly: ["error", "all"],
        },
    },
    {
        // Comments follow TSDoc, see AGENTS.md's "Code style". The scripts inside .astro files
        // are left out.
        files: ["**/*.ts", "**/*.astro"],
        ignores: ["**/*.astro/*.ts"],
        plugins: { jsdoc },
        rules: {
            // Only exported functions need a comment. `@param` and `@returns` are optional, but a
            // `@param` must name a real parameter.
            "jsdoc/require-jsdoc": [
                "error",
                {
                    publicOnly: true,
                    require: {
                        FunctionDeclaration: true,
                        ArrowFunctionExpression: true,
                        FunctionExpression: true,
                        MethodDefinition: true,
                    },
                },
            ],
            "jsdoc/check-param-names": ["error", { checkDestructured: false, disableMissingParamChecks: true }],
            // TypeScript already has the types, and a misspelled tag is an error.
            "jsdoc/no-types": "error",
            "jsdoc/check-tag-names": ["error", { definedTags: ["remarks"] }],
        },
    },
);
