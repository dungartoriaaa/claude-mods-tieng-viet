import type { RowSpec } from './rows'
import type { EngineInterface, RenderSurface } from 'claude-code'
import { ui } from './state'
import { PANE } from './consts'

export type ShortcutKey = { key: string; label: string; terminal?: true }
export type ShortcutGroup = { title: string; keys: ShortcutKey[] }

const GROUPS: readonly ShortcutGroup[] = [
  {
    title: 'Di chuyển',
    keys: [
      { key: 'j / k', label: 'xuống / lên' },
      { key: 'h / l', label: 'thu gọn hoặc lên thư mục cha / mở rộng' },
      { key: 'o, Enter', label: 'mở tệp hoặc đóng/mở thư mục' },
      { key: 'z', label: 'nhảy tới thư mục' },
      { key: 'Space', label: 'Quick Look trên macOS', terminal: true },
    ],
  },
  {
    title: 'Tìm',
    keys: [
      { key: 's', label: 'chuyển vào ô tìm' },
      { key: 'i', label: 'tìm trong thư mục dưới con trỏ' },
      { key: 'c / r', label: 'phân biệt hoa thường / biểu thức chính quy' },
      { key: 'q', label: 'tìm trong nội dung tệp thay vì tên' },
    ],
  },
  {
    title: 'Tệp và thao tác',
    keys: [
      { key: 'd', label: 'diff' },
      { key: 'click', label: 'chọn một dòng' },
      { key: 'ctrl+click', label: 'thêm hoặc bỏ một dòng; alt+click trên macOS' },
      { key: 'shift+click', label: 'chọn dải từ điểm neo' },
      { key: 'shift+j / k', label: 'mở rộng vùng chọn xuống / lên' },
      { key: 'v / V', label: 'thêm hoặc bỏ dòng / xoá các đánh dấu' },
      { key: 'y / Y', label: 'sao chép đường dẫn tương đối / tuyệt đối' },
      { key: 'u', label: 'sao chép tên' },
      { key: 't', label: 'mở shell trong pane tmux hoặc herdr' },
      { key: 'x', label: 'bảo vệ khỏi việc Claude sửa' },
      { key: 'w', label: 'tệp được ghi ra ngoài repo' },
    ],
  },
  {
    title: 'Hiển thị',
    keys: [
      { key: 'p', label: 'xem trước hoặc treemap', terminal: true },
      { key: 'f / b', label: 'lật trang xem trước', terminal: true },
      { key: '[ / ]', label: 'trang PDF hoặc Word trước / sau', terminal: true },
      { key: 'a', label: 'tự thu gọn' },
      { key: 'n / g / m', label: 'sắp xếp theo tên / git / giá trị' },
    ],
  },
  {
    title: 'Pane',
    keys: [
      { key: '?', label: 'hiện hoặc ẩn danh sách này', terminal: true },
      { key: 'ctrl+x tab', label: 'chuyển bàn phím vào pane', terminal: true },
      { key: 'alt+l', label: 'chuyển bàn phím vào cây', terminal: true },
      { key: 'alt+h', label: 'quay lại prompt', terminal: true },
      { key: '/filetree keys', label: 'thiết lập alt+l và alt+h', terminal: true },
      { key: 'Esc', label: 'quay lại prompt', terminal: true },
    ],
  },
]

const SCROLL_KEYS: ReadonlySet<string> = new Set(['up', 'down', 'j', 'k', 'pageup', 'pagedown', 'f', 'b', 'home', 'end'])

let deskKeysAt = 0

export function shortcutGroups(desktop: boolean): ShortcutGroup[] {
  return GROUPS.map(g => ({ title: g.title, keys: g.keys.filter(k => !desktop || !k.terminal) })).filter(g => g.keys.length > 0)
}

export function shortcutRows(accent: string, muted: string): RowSpec[] {
  const groups = shortcutGroups(false)
  const width = Math.max(...groups.flatMap(g => g.keys.map(k => k.key.length))) + 2
  const rows: RowSpec[] = [{ id: '', left: [{ t: ' Bảng phím tắt', b: true, c: accent }], right: [{ t: '? để đóng ', c: muted }] }]
  for (const g of groups) {
    rows.push({ id: '', left: [{ t: ' ' }], right: [] })
    rows.push({ id: '', left: [{ t: ` ${g.title}`, b: true }], right: [] })
    for (const k of g.keys) rows.push({ id: '', left: [{ t: `   ${k.key.padEnd(width)}`, c: accent }, { t: k.label }], right: [] })
  }
  return rows
}

export function toggleShortcuts($: EngineInterface, open = !ui.shortcutsShown): void {
  ui.shortcutsShown = open
  ui.shortcutsTop = 0
  deskKeysAt = 0
  void $.ui.invalidate('ui.render')
}

export function scrollShortcuts($: EngineInterface, by: number): void {
  const top = Math.max(0, Math.min(ui.shortcutsMax, ui.shortcutsTop + by))
  if (top === ui.shortcutsTop) return
  ui.shortcutsTop = top
  void $.ui.invalidate('ui.render')
}

export function shortcutKey($: EngineInterface, key: string, surface?: RenderSurface): boolean {
  if (key === '?') {
    toggleShortcuts($)
    return true
  }
  if (!ui.shortcutsShown) return false
  if (SCROLL_KEYS.has(key)) {
    const page = Math.max(1, ui.shortcutsPage - 1)
    const by: Record<string, number> = { up: -1, k: -1, down: 1, j: 1, pageup: -page, b: -page, pagedown: page, f: page, home: -Infinity, end: Infinity }
    if (surface !== 'desktop') scrollShortcuts($, by[key] ?? 0)
    else {
      const titles = shortcutGroups(true).map(g => g.title)
      const step = by[key] ?? 0
      deskKeysAt = Math.max(0, Math.min(titles.length - 1, deskKeysAt + (Number.isFinite(step) ? Math.sign(step) * (Math.abs(step) > 1 ? 3 : 1) : step)))
      void $.ui.scroll({ to: { key: `keys-${titles[deskKeysAt]}` }, in: PANE, block: 'start' }).catch(() => undefined)
    }
    return true
  }
  toggleShortcuts($, false)
  return false
}
