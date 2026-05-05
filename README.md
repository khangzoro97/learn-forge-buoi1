# Ứng dụng Forge Confluence Space Page

Ứng dụng Forge này thêm module `confluence:spacePage` và hiển thị thông tin Space trong Confluence sidebar.

Ứng dụng sử dụng:
- UI Kit (`@forge/react`)
- Node.js runtime (`nodejs22.x`)
- `useProductContext()` để lấy `spaceKey` (không hardcode)

## Yêu cầu trước khi chạy

- Cài Forge CLI và đăng nhập:
```bash
npm install -g @forge/cli
forge login
```
- Có quyền truy cập vào một Confluence Cloud site để cài Forge app.

## Cài đặt và chạy

Từ thư mục project này:

```bash
npm install
forge deploy
forge install
```

Khi `forge install` hỏi thông tin, chọn:
- Product: `Confluence`
- Installation context: Confluence site của bạn

## Phát triển local

Chạy tunnel để phát triển local:

```bash
forge tunnel
```

Sau khi thay đổi code:
- Chạy `forge deploy` để deploy phiên bản mới.
- Chạy lại `forge install --upgrade` khi cần (ví dụ sau khi đổi permission/module).

## Cách sử dụng

1. Mở một Space bất kỳ trong site Confluence đã cài app.
2. Trong Space sidebar, mở mục **Space Info Page**.
3. Trang hiển thị `spaceKey` lấy trực tiếp từ `useProductContext()`.
4. Nếu không có context Space, trang sẽ hiển thị `SectionMessage` cảnh báo.
