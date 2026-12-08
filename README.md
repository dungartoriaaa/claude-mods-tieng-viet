# Mod Claude Code tiếng Việt

Bản dịch tiếng Việt cho ba mod Claude Code mã nguồn mở. Chỉ dịch chữ hiện trên giao diện (nút, tooltip, thông báo, bảng trạng thái, phần `/config`). Tên lệnh, code và mọi chữ gửi cho Claude giữ nguyên tiếng Anh, để không làm hỏng prompt cache.

| Mod | Làm gì | Bản gốc | Giấy phép |
|---|---|---|---|
| `filetree` | Pane cây thư mục kiểu IDE: tệp Claude đang đọc/sửa sáng lên, trạng thái git, tìm kiếm | [data-goblin/claude-code-filetree](https://github.com/data-goblin/claude-code-filetree) 0.9.2 | MIT |
| `cache-tax` | Giữ prompt cache còn ấm, báo giá trước khi gửi lúc cache đã nguội | [karanb192/cache-tax](https://github.com/karanb192/cache-tax) 2.5.1 | MIT |
| `human-in-the-loop` | Claude giao cho bạn những việc chỉ người làm được, chờ trong pane "Việc của tôi" (`/my-tasks`) | [tzafrir/human-in-the-loop](https://github.com/tzafrir/human-in-the-loop) 0.1.10 | MIT |

Mỗi mod giữ nguyên file `LICENSE` và bản quyền của tác giả gốc trong thư mục của nó. Mọi công sức thiết kế và lập trình thuộc về các tác giả gốc; repo này chỉ thêm phần dịch.

## Cài đặt

Thêm marketplace một lần:

```
claude plugin marketplace add dungartoriaaa/claude-mods-tieng-viet
```

Rồi cài mod muốn dùng:

```
claude plugin install filetree@mods-tieng-viet
claude plugin install cache-tax@mods-tieng-viet
claude plugin install human-in-the-loop@mods-tieng-viet
```

Nếu đang dùng bản gốc tiếng Anh của mod nào, gỡ bản đó trước (ví dụ `claude plugin uninstall filetree@claude-code-filetree`) để không có hai bản trùng tên. Trong app Claude Desktop, bấm dấu + cạnh ô nhập → Plugins → Add marketplace với `dungartoriaaa/claude-mods-tieng-viet`, rồi Add plugin.

## Lưu ý

- filetree 0.9.2 trên app Desktop có lỗi chữ "flooded the page with messages" đè lên pane khi bật hiệu ứng shimmer ([issue #94 ở repo gốc](https://github.com/data-goblin/claude-code-filetree/issues/94)). Tắt bằng `/config` → filetree → Activity shimmer → `off`, rồi `/reload-plugins`.
- Bản dịch không tự nhận cập nhật từ repo gốc.
