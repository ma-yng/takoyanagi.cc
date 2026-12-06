import { describe, expect, it } from "vitest";
import { pageTitle, SITE_NAME } from "./site";

describe("pageTitle", () => {
  it("ページ名があれば「ページ名 | サイト名」にする", () => {
    expect(pageTitle("About")).toBe(`About | ${SITE_NAME}`);
  });

  it("ページ名が空・空白・未指定ならサイト名だけにする", () => {
    expect(pageTitle()).toBe(SITE_NAME);
    expect(pageTitle("")).toBe(SITE_NAME);
    expect(pageTitle("   ")).toBe(SITE_NAME);
  });
});
