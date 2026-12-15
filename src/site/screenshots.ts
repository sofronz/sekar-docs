import analytics from "../../docs/screenshots/analytics.png";
import cmsEditor from "../../docs/screenshots/cms-editor.png";
import cmsPosts from "../../docs/screenshots/cms-posts.png";
import components from "../../docs/screenshots/components.png";
import dashboard from "../../docs/screenshots/dashboard.png";
import mailWelcome from "../../docs/screenshots/mail-welcome.png";
import products from "../../docs/screenshots/products.png";
import themePlayground from "../../docs/screenshots/theme-playground.png";
import transactionDetail from "../../docs/screenshots/transaction-detail.png";
import transactions from "../../docs/screenshots/transactions.png";
import users from "../../docs/screenshots/users.png";

/**
 * Peta screenshot preview dashboard.
 *
 * Di-import lewat Vite agar ikut di-hash & di-optimasi saat build; galeri
 * landing memuatnya secara lazy agar initial load tetap ringan.
 */
export const SCREENSHOTS = {
  analytics,
  cmsEditor,
  cmsPosts,
  components,
  dashboard,
  mailWelcome,
  products,
  themePlayground,
  transactionDetail,
  transactions,
  users,
} as const;

export type ScreenshotKey = keyof typeof SCREENSHOTS;
