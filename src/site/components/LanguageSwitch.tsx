import { Switch, cn } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { UI } from "../content";

/** Toggle bahasa ID/EN yang dipakai bersama di navbar situs & docs. */
export function LanguageSwitch() {
  const { lang, setLang, pick } = useLanguage();
  return (
    <div
      className="k-panel flex items-center gap-1.5 px-2 py-1"
      role="group"
      aria-label={pick(UI.languageAria)}
    >
      <span
        className={cn(
          "font-display text-[11px] font-bold uppercase",
          lang === "id" ? "text-content" : "text-content-muted",
        )}
      >
        ID
      </span>
      <Switch
        checked={lang === "en"}
        onCheckedChange={(checked) => setLang(checked ? "en" : "id")}
        aria-label={pick(UI.languageAria)}
      />
      <span
        className={cn(
          "font-display text-[11px] font-bold uppercase",
          lang === "en" ? "text-content" : "text-content-muted",
        )}
      >
        EN
      </span>
    </div>
  );
}
