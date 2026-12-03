import { htmlToDOM, type DOMNode, type Element } from "html-react-parser";

export const ALLOWED_TAGS = new Set([
  "p",
  "br",
  "h2",
  "h3",
  "strong",
  "em",
  "u",
  "s",
  "ul",
  "ol",
  "li",
  "blockquote",
  "a",
]);

export const DROPPED_TAGS = new Set(["script", "style", "template", "iframe", "object", "embed", "noscript"]);

const ELEMENT_NODE_TYPES = new Set(["tag", "script", "style"]);

const SAFE_HREF = /^(https?:|mailto:|\/(?!\/))/i;

export const isElement = (node: DOMNode): node is Element => ELEMENT_NODE_TYPES.has(node.type);

export const isSafeHref = (href: string | undefined): href is string =>
  href !== undefined && SAFE_HREF.test(href.trim());

export const isEmptyHtml = (html: string | null | undefined): boolean =>
  !html || html.replace(/<[^>]*>|&nbsp;/g, "").trim() === "";

export type TitledPoint = {
  title: string;
  description?: string;
};

const POINT_TITLE_TAG = "h3";
const POINT_TEXT_TAG = "p";

const textOf = (node: DOMNode): string => {
  if (node.type === "text") return node.data;
  if (isElement(node)) {
    if (node.name === "br") return " ";
    return (node.children as DOMNode[]).map(textOf).join("");
  }
  return "";
};

const normalizeSpaces = (text: string) => text.replace(/\s+/g, " ").trim();

const appendText = (existing: string | undefined, text: string) =>
  existing ? `${existing} ${text}` : text;

export const toTitledPoints = (html: string | null | undefined): TitledPoint[] => {
  if (!html || isEmptyHtml(html)) return [];

  const points: TitledPoint[] = [];
  let currentPoint: TitledPoint | undefined;

  for (const node of htmlToDOM(html) as DOMNode[]) {
    if (!isElement(node)) continue;
    const text = normalizeSpaces(textOf(node));
    if (!text) continue;

    if (node.name === POINT_TITLE_TAG) {
      currentPoint = { title: text };
      points.push(currentPoint);
    } else if (node.name === POINT_TEXT_TAG && currentPoint) {
      currentPoint.description = appendText(currentPoint.description, text);
    } else {
      points.push({ title: text });
    }
  }

  return points;
};
