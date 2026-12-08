import badgeSource from "@registry/uarui/ui/badge.tsx?raw";
import buttonSource from "@registry/uarui/ui/button.tsx?raw";
import cardSource from "@registry/uarui/ui/card.tsx?raw";
import checkboxSource from "@registry/uarui/ui/checkbox.tsx?raw";
import collapsibleSource from "@registry/uarui/ui/collapsible.tsx?raw";
import comboboxSource from "@registry/uarui/ui/combobox.tsx?raw";
import datePickerSource from "@registry/uarui/ui/date-picker.tsx?raw";
import dateRangePickerSource from "@registry/uarui/ui/date-range-picker.tsx?raw";
import dialogSource from "@registry/uarui/ui/dialog.tsx?raw";
import dropdownMenuSource from "@registry/uarui/ui/dropdown-menu.tsx?raw";
import fieldSource from "@registry/uarui/ui/field.tsx?raw";
import fileUploadSource from "@registry/uarui/ui/file-upload.tsx?raw";
import formSource from "@registry/uarui/ui/form.tsx?raw";
import inputGroupSource from "@registry/uarui/ui/input-group.tsx?raw";
import inputSource from "@registry/uarui/ui/input.tsx?raw";
import labelSource from "@registry/uarui/ui/label.tsx?raw";
import navigationMenuSource from "@registry/uarui/ui/navigation-menu.tsx?raw";
import numberInputSource from "@registry/uarui/ui/number-input.tsx?raw";
import popConfirmSource from "@registry/uarui/ui/pop-confirm.tsx?raw";
import popoverSource from "@registry/uarui/ui/popover.tsx?raw";
import progressSource from "@registry/uarui/ui/progress.tsx?raw";
import selectSource from "@registry/uarui/ui/select.tsx?raw";
import sheetSource from "@registry/uarui/ui/sheet.tsx?raw";
import sonnerSource from "@registry/uarui/ui/sonner.tsx?raw";
import switchSource from "@registry/uarui/ui/switch.tsx?raw";
import textareaSource from "@registry/uarui/ui/textarea.tsx?raw";
import timePickerSource from "@registry/uarui/ui/time-picker.tsx?raw";

import dtBulkBarSource from "@registry/uarui/data-table/bulk-bar.tsx?raw";
import dtColumnFilterSource from "@registry/uarui/data-table/column-filter.tsx?raw";
import dtCssSource from "@registry/uarui/data-table/data-table.css?raw";
import dtMainSource from "@registry/uarui/data-table/data-table.tsx?raw";
import dtExportUtilsSource from "@registry/uarui/data-table/export-utils.ts?raw";
import dtFilterUtilsSource from "@registry/uarui/data-table/filter-utils.ts?raw";
import dtHeaderCellSource from "@registry/uarui/data-table/header-cell.tsx?raw";
import dtLocaleSource from "@registry/uarui/data-table/locale.tsx?raw";
import dtPaginationSource from "@registry/uarui/data-table/pagination.tsx?raw";
import dtPersistenceSource from "@registry/uarui/data-table/persistence.tsx?raw";
import dtPowerSearchSource from "@registry/uarui/data-table/power-search.tsx?raw";
import dtToolbarControlsSource from "@registry/uarui/data-table/toolbar-controls.tsx?raw";
import dtLibLocalesSource from "@registry/uarui/lib/data-table/locales.ts?raw";
import dtLibQuerySource from "@registry/uarui/lib/data-table/query.ts?raw";
import dtLibTypesSource from "@registry/uarui/lib/data-table/types.ts?raw";

import type { ComponentSlug } from "@/lib/registry-catalog";

export interface SourceFileEntry {
  path: string;
  code: string;
}

export const REGISTRY_FILES: Record<ComponentSlug, SourceFileEntry[]> = {
  "data-table": [
    { path: "components/data-table/data-table.tsx", code: dtMainSource },
    { path: "components/data-table/data-table.css", code: dtCssSource },
    { path: "lib/data-table/types.ts", code: dtLibTypesSource },
    { path: "lib/data-table/query.ts", code: dtLibQuerySource },
    { path: "lib/data-table/locales.ts", code: dtLibLocalesSource },
    { path: "components/data-table/power-search.tsx", code: dtPowerSearchSource },
    { path: "components/data-table/header-cell.tsx", code: dtHeaderCellSource },
    { path: "components/data-table/column-filter.tsx", code: dtColumnFilterSource },
    { path: "components/data-table/toolbar-controls.tsx", code: dtToolbarControlsSource },
    { path: "components/data-table/bulk-bar.tsx", code: dtBulkBarSource },
    { path: "components/data-table/pagination.tsx", code: dtPaginationSource },
    { path: "components/data-table/filter-utils.ts", code: dtFilterUtilsSource },
    { path: "components/data-table/export-utils.ts", code: dtExportUtilsSource },
    { path: "components/data-table/locale.tsx", code: dtLocaleSource },
    { path: "components/data-table/persistence.tsx", code: dtPersistenceSource },
  ],
  button: [{ path: "components/ui/button.tsx", code: buttonSource }],
  badge: [{ path: "components/ui/badge.tsx", code: badgeSource }],
  card: [{ path: "components/ui/card.tsx", code: cardSource }],
  checkbox: [{ path: "components/ui/checkbox.tsx", code: checkboxSource }],
  collapsible: [{ path: "components/ui/collapsible.tsx", code: collapsibleSource }],
  combobox: [{ path: "components/ui/combobox.tsx", code: comboboxSource }],
  "date-picker": [
    { path: "components/ui/date-picker.tsx", code: datePickerSource },
  ],
  "date-range-picker": [
    { path: "components/ui/date-range-picker.tsx", code: dateRangePickerSource },
  ],
  dialog: [{ path: "components/ui/dialog.tsx", code: dialogSource }],
  "dropdown-menu": [
    { path: "components/ui/dropdown-menu.tsx", code: dropdownMenuSource },
  ],
  field: [{ path: "components/ui/field.tsx", code: fieldSource }],
  "file-upload": [
    { path: "components/ui/file-upload.tsx", code: fileUploadSource },
  ],
  form: [{ path: "components/ui/form.tsx", code: formSource }],
  input: [{ path: "components/ui/input.tsx", code: inputSource }],
  "input-group": [
    { path: "components/ui/input-group.tsx", code: inputGroupSource },
  ],
  label: [{ path: "components/ui/label.tsx", code: labelSource }],
  "navigation-menu": [
    { path: "components/ui/navigation-menu.tsx", code: navigationMenuSource },
  ],
  "number-input": [
    { path: "components/ui/number-input.tsx", code: numberInputSource },
  ],
  "pop-confirm": [
    { path: "components/ui/pop-confirm.tsx", code: popConfirmSource },
  ],
  popover: [{ path: "components/ui/popover.tsx", code: popoverSource }],
  progress: [{ path: "components/ui/progress.tsx", code: progressSource }],
  select: [{ path: "components/ui/select.tsx", code: selectSource }],
  sheet: [{ path: "components/ui/sheet.tsx", code: sheetSource }],
  sonner: [{ path: "components/ui/sonner.tsx", code: sonnerSource }],
  switch: [{ path: "components/ui/switch.tsx", code: switchSource }],
  textarea: [{ path: "components/ui/textarea.tsx", code: textareaSource }],
  "time-picker": [
    { path: "components/ui/time-picker.tsx", code: timePickerSource },
  ],
};
