# Mod Claude Code tiếng Việt

Marketplace gồm bản dịch tiếng Việt của ba mod Claude Code mã nguồn mở, cùng một mod tự viết bằng tiếng Việt.

## Bản dịch

Chỉ dịch chữ hiện trên giao diện (nút, tooltip, thông báo, bảng trạng thái, phần `/config`). Tên lệnh, code và mọi chữ gửi cho Claude giữ nguyên tiếng Anh, để không làm hỏng prompt cache.

| Mod | Làm gì | Bản gốc | Giấy phép |
|---|---|---|---|
| `filetree` | Pane cây thư mục kiểu IDE: tệp Claude đang đọc/sửa sáng lên, trạng thái git, tìm kiếm | [data-goblin/claude-code-filetree](https://github.com/data-goblin/claude-code-filetree) 0.9.2 | MIT |
| `cache-tax` | Giữ prompt cache còn ấm, báo giá trước khi gửi lúc cache đã nguội | [karanb192/cache-tax](https://github.com/karanb192/cache-tax) 2.5.1 | MIT |
| `human-in-the-loop` | Claude giao cho bạn những việc chỉ người làm được, chờ trong pane "Việc của tôi" (`/my-tasks`) | [tzafrir/human-in-the-loop](https://github.com/tzafrir/human-in-the-loop) 0.1.10 | MIT |

Mỗi mod giữ nguyên file `LICENSE` và bản quyền của tác giả gốc trong thư mục của nó. Mọi công sức thiết kế và lập trình thuộc về các tác giả gốc; repo này chỉ thêm phần dịch.

## Mod tự viết

| Mod | Làm gì | Mã nguồn | Giấy phép |
|---|---|---|---|
| `theo-doi-subagent` | Pane theo dõi subagent và lệnh shell chạy nền: linh vật pixel-art, model, mức suy luận, % ngữ cảnh, chi phí, thời gian; dải tiến độ trên ô nhập | [dungartoriaaa/theo-doi-subagent](https://github.com/dungartoriaaa/theo-doi-subagent) | MIT |

Marketplace này chỉ trỏ tới repo riêng của mod, không chép code sang.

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
claude plugin install theo-doi-subagent@mods-tieng-viet
```

Nếu đang dùng bản gốc tiếng Anh của mod nào, gỡ bản đó trước (ví dụ `claude plugin uninstall filetree@claude-code-filetree`) để không có hai bản trùng tên. Trong app Claude Desktop, bấm dấu + cạnh ô nhập → Plugins → Add marketplace với `dungartoriaaa/claude-mods-tieng-viet`, rồi Add plugin.

## Lưu ý

- filetree 0.9.2 trên app Desktop có lỗi chữ "flooded the page with messages" đè lên pane khi bật hiệu ứng shimmer ([issue #94 ở repo gốc](https://github.com/data-goblin/claude-code-filetree/issues/94)). Tắt bằng `/config` → filetree → Activity shimmer → `off`, rồi `/reload-plugins`.
- Bản dịch không tự nhận cập nhật từ repo gốc.
