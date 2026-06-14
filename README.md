Logic xử lý Play/Pause khi cuộn trang:

- Để tối ưu hiệu năng hiển thị và tránh việc nhiều video cùng play một lúc gây giật lag, sử dụng Intersection Observer API.

Cách hoạt động:

- Khởi tạo một `IntersectionObserver` bên trong `useEffect` của component `VideoCard`.
- Thiết lập `threshold: 0.6` (khi 60% diện tích của Video lọt vào khung nhìn viewport thì callback mới được gọi).
- Khi người dùng cuộn trang:
  - Nếu `entry.isIntersecting === true`: Kích hoạt hàm `videoRef.current.play()`.
  - Nếu `entry.isIntersecting === false`: Kích hoạt hàm `videoRef.current.pause()`.
- Việc này được quản lý thông qua tham chiếu `useRef` trỏ trực tiếp đến thẻ `<video>`, giúp thao tác thẳng với DOM elements mà không cần render lại component liên tục.
