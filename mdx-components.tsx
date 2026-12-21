import type { MDXComponents } from "mdx/types";
import Bars from "@/components/Bars";
import Flow from "@/components/Flow";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...components, Flow, Bars };
}
