import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h2: (props) => <h2 className="mt-10 mb-3 text-xl font-semibold" {...props} />,
  h3: (props) => <h3 className="mt-6 mb-2 text-lg font-medium" {...props} />,
  p: (props) => <p className="mb-4 leading-relaxed text-foreground/85" {...props} />,
  ul: (props) => <ul className="mb-4 ml-5 list-disc space-y-2 text-foreground/85" {...props} />,
  li: (props) => <li className="leading-relaxed" {...props} />,
  a: (props) => <a className="text-accent hover:underline" {...props} />,
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  pre: (props) => (
    <pre
      className="mb-4 overflow-x-auto rounded-2xl border border-border bg-background p-4 font-mono text-xs leading-relaxed"
      {...props}
    />
  ),
  code: (props) => <code className="font-mono text-[0.85em]" {...props} />,
};
