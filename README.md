# Ứng dụng Forge Jira Issue Panel

Ứng dụng Forge này thêm module `jira:issuePanel` và hiển thị thông tin issue từ Jira REST API:
- `summary`
- `status`
- `assignee`

Ứng dụng sử dụng:
- UI Kit (`@forge/react`)
- Resolver chạy trên Node.js runtime (`nodejs22.x`)
- Jira scopes: `read:issue:jira`, `read:jira-work`

## Yêu cầu trước khi chạy

- Cài Forge CLI và đăng nhập:
```bash
npm install -g @forge/cli
forge login
```
- Có quyền truy cập vào một Jira Cloud site để cài Forge app.

## Cài đặt và chạy

Từ thư mục project này:

```bash
npm install
forge deploy
forge install
```

Khi `forge install` hỏi thông tin, chọn:
- Product: `Jira`
- Installation context: Jira site của bạn

## Phát triển local

Chạy tunnel để phát triển local:

```bash
forge tunnel
```

Sau khi thay đổi code:
- Chạy `forge deploy` để deploy phiên bản mới.
- Chạy lại `forge install --upgrade` khi cần (ví dụ sau khi đổi permission/module).

## Cách sử dụng

1. Mở bất kỳ Jira issue nào trong site đã cài app.
2. Mở **Issue Details Panel** trong màn hình issue.
3. Panel sẽ tải `summary`, `status`, và `assignee` từ Jira API.
4. Khi đang gọi API, panel hiển thị spinner.
5. Nếu API lỗi, panel hiển thị `SectionMessage` dạng lỗi.
