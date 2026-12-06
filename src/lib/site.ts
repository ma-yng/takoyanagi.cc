export const SITE_NAME = "takoyanagi.cc";

/** ページの <title> を組み立てる。ページ名がなければサイト名だけを返す。 */
export function pageTitle(page?: string): string {
  const name = page?.trim();
  return name ? `${name} | ${SITE_NAME}` : SITE_NAME;
}
