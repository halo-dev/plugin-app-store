import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { ref } from "vue";
import AppVersionCheckBar from "../AppVersionCheckBar.vue";
import ThemeOrPluginVersionCheckBar from "../ThemeOrPluginVersionCheckBar.vue";

vi.mock("@/composables/use-app-compare", () => ({
  useAppCompare: () => ({
    hasUpdate: true,
    isSatisfies: true,
  }),
}));

vi.mock("@/composables/use-theme-version", () => ({
  useThemeVersion: () => ({
    hasUpdate: true,
    matchedApp: ref({ downloadable: true }),
  }),
}));

vi.mock("@/composables/use-plugin-version", () => ({
  usePluginVersion: () => ({
    hasUpdate: true,
    matchedApp: ref({ downloadable: true }),
  }),
}));

vi.mock("@/composables/use-app-download", () => ({
  useAppDownload: () => ({
    upgrading: ref(false),
    handleUpgrade: vi.fn(),
  }),
}));

describe("AppVersionCheckBar", () => {
  it("uses Halo design tokens so the update hint is readable in dark mode", () => {
    const wrapper = mount(AppVersionCheckBar, {
      props: {
        app: {
          downloadable: true,
          application: { metadata: { name: "app-test" } },
        } as never,
      },
      global: {
        stubs: { AppDetailModal: true },
      },
    });

    const html = wrapper.html();

    expect(html).toContain("as-text-[var(--ui-color-foreground-muted)]");
    expect(html).toContain("as-text-[var(--ui-color-foreground)]");
    expect(html).not.toContain("as-text-gray-900");
    expect(html).not.toContain("as-text-gray-500");
  });

  it("uses Halo design tokens in the theme and plugin update hint", () => {
    const wrapper = mount(ThemeOrPluginVersionCheckBar, {
      props: {
        theme: {
          metadata: { name: "theme-test" },
        } as never,
      },
      global: {
        stubs: { AppDetailModal: true },
      },
    });

    const html = wrapper.html();

    expect(html).toContain("as-text-[var(--ui-color-foreground-muted)]");
    expect(html).toContain("as-text-[var(--ui-color-foreground)]");
    expect(html).not.toContain("as-text-gray-900");
    expect(html).not.toContain("as-text-gray-500");
  });
});
