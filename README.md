# j2me-starter

Mẫu khởi tạo cho ứng dụng Java ME (J2ME). Mục đích: cung cấp cấu trúc dự án tối giản để phát triển, build và chạy MIDlet tren IDE InteliJi

## Tính năng

- Cấu trúc thư mục tiêu chuẩn cho MIDlet
- Tập lệnh build cơ bản

## Yêu cầu

- JDK (JDK để build nên là JDK 17, config ở project struct)
- Công cụ build: Ant (Tải them ant plugin)
- NodeJS

## Cài đặt & build

1.  Mở terminal chạy lần lượt các lệnh này:

    ```bash
    cd ~
    ```
    ```bash
    git clone https://github.com/0xFenix/j2me-starter.git
    ```
    ```bash
    cd j2me-starter
    ```

    ```bash
    npm install
    ```
    ```bash
    npm link
    ```

2.  Để tạo project bất kỳ, chạy lệnh sau:
    ```bash
    create-j2me-project
    ```
3.  Sau khi tạo đuợc rôi thì mở project đã tạo bằng inteliJi IDE
4.  config jdk project (cài ở project struct)
5.  Tải JRE Và config ở chỗ jdk.home (Tải jdk ở InteliJi IDE luôn cho dễ quản lí)

## Chạy

- Ở góc phải phía trên có nút build đã được mình config rồi, chỉ cần chạy là xong !

## Cấu trúc dự án (ví dụ)

- app/src/ — mã nguồn Java
- app/res/ — tài nguyên (ảnh, cấu hình)
- dist/ — File jar đã được build
- build.xml — File Ant Build

## Góp ý & đóng góp

- Mở issue để báo lỗi hoặc đề xuất tính năng
- Tạo pull request cho các thay đổi nhỏ; mô tả rõ mục đích và cách test
