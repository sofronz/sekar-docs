import { useLocation, useNavigate } from "react-router-dom";
import { NavigationItem } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { COMPONENT_DOCS_SORTED } from "../../views/components/registry";
import { DOC_NAV, DOC_NAV_GROUPS, type DocNavEntry } from "../content";

/** Id anchor artikel komponen di halaman referensi. */
function componentAnchorId(id: string): string {
  return `docs-component-${id}`;
}

/** Apakah item nav docs sedang aktif untuk pathname saat ini. */
function isNavActive(item: DocNavEntry, pathname: string): boolean {
  return item.to === "/docs" ? pathname === "/docs" : pathname === item.to;
}

/**
 * Daftar navigasi dokumentasi di sidebar kiri.
 *
 * Memakai komponen `NavigationItem` dari Sekar UI agar gaya item sama dengan
 * navigasi Sekar lainnya. Di bawah item "Components" ditampilkan seluruh
 * komponen sebagai sub-daftar yang bisa di-scroll (desktop).
 */
export function DocsSidebar() {
  const { pick } = useLanguage();
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();

  return (
    <>
      {/* Desktop: item bergrup, dapat di-scroll dari dalam panel */}
      <div className="hidden flex-col gap-4 lg:flex">
        {DOC_NAV_GROUPS.map((group) => {
          const items = DOC_NAV.filter((item) => item.group === group.id);
          if (items.length === 0) return null;
          return (
            <div key={group.id} className="flex flex-col gap-1">
              <span className="px-3 pb-0.5 font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
                {pick(group.title)}
              </span>
              {items.map((item) => (
                <div key={item.id} className="flex flex-col gap-1">
                  {item.id === "components" ? (
                    <div className="ml-3 flex flex-col gap-1 border-l-2 border-border pl-2">
                      {COMPONENT_DOCS_SORTED.map((doc) => {
                        const anchor = componentAnchorId(doc.id);
                        const active =
                          pathname === "/docs/components" && hash === `#${anchor}`;
                        return (
                          <NavigationItem
                            key={doc.id}
                            label={doc.name}
                            active={active}
                            className="h-8 px-2 font-sans text-xs"
                            onClick={() =>
                              navigate({ pathname: item.to, hash: `#${anchor}` })
                            }
                          />
                        );
                      })}
                    </div>
                  ) : (
                    <NavigationItem
                      label={pick(item.title)}
                      active={isNavActive(item, pathname)}
                      className="h-9"
                      onClick={() => navigate(item.to)}
                    />
                  )}
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* Mobile: baris scroll horizontal */}
      <div className="flex gap-1 lg:hidden">
        {DOC_NAV.map((item) => (
          <NavigationItem
            key={item.id}
            label={pick(item.title)}
            active={isNavActive(item, pathname)}
            className="h-9 w-auto shrink-0"
            onClick={() => navigate(item.to)}
          />
        ))}
      </div>
    </>
  );
}
