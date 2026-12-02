# Bài Tập Cá Nhân: CSS Cơ Bản (Lab 04 – Introduction to CSS)

## 1. Thông tin sinh viên
* **Họ và tên:** Nguyễn Thành Huy
* **MSSV:** 89244020058
* **Lớp học phần:** Phát triển ứng dụng Thương mại điện tử *(Điền mã lớp học phần của bạn)*
* **Trường:** Đại học Kinh tế TP. Hồ Chí Minh (UEH)
* **GitHub cá nhân:** [https://github.com/Huy462000](https://github.com/Huy462000)

---

## 2. Mục tiêu thực hiện Lab 04
* Nắm vững cú pháp và 3 cách nhúng CSS vào tài liệu HTML: Inline Styles, Embedded Style Sheets và External Style Sheets.
* Sử dụng thành thạo các nhóm bộ chọn CSS (Element, Class, ID, Attribute, Pseudo-class và Contextual Selectors) để nhắm đúng phần tử cần định dạng.
* Hiểu rõ nguyên tắc kế thừa, thứ tự ưu tiên (Cascade & Specificity) khi có nhiều quy tắc CSS cùng tác động lên một phần tử.
* Vận dụng mô hình hộp **CSS Box Model** (`content`, `padding`, `border`, `margin`) và kỹ thuật CSS Reset để kiểm soát bố cục.
* Thực hành định dạng màu nền, hình nền, kỹ thuật cắt ảnh **CSS Sprite**, thiết lập kiểu chữ (Web Fonts) và trình bày đoạn văn bản chuẩn xác.

---

## 3. Cấu trúc thư mục
```text
CSS-CoBan/
├── index.html                  # Trang chủ giới thiệu và điều hướng toàn bộ bài Lab
├── README.md                   # Tài liệu mô tả dự án và hướng dẫn truy cập
├── css/
│   └── style.css               # File CSS định dạng giao diện responsive cho trang chủ
├── images/                     # Hình ảnh cá nhân và tài nguyên dùng chung cho trang chủ
└── LAB04/
    ├── images/                 # Thư mục hình ảnh tài nguyên của bộ bài tập Lab 04
    ├── EX1/                    # 4.1 Adding Styles (Inline CSS)
    ├── EX2/                    # 4.2 Embedded Style Sheets (Tự tạo từ Exercise 4.1)
    ├── EX3/                    # 4.3 External Style Sheets
    ├── EX4/                    # 4.4 Element, Class, and ID Selectors
    ├── EX5/                    # 4.5 Attribute Selectors
    ├── EX6/                    # 4.6 Pseudo Selectors and Lists
    ├── EX7/                    # 4.7 Contextual Selectors
    ├── EX8/                    # 4.8 CSS Cascade
    ├── EX9/                    # 4.9 Borders, Margins, and Padding
    ├── EX10/                   # 4.10 Background Style & CSS Sprite
    ├── EX11/                   # 4.11 CSS Font Sizes
    ├── EX12/                   # 4.12 CSS Fonts (Google Fonts)
    └── EX13/                   # 4.13 CSS Paragraphs
```

---

## 4. Mô tả nội dung các nhóm Exercise

* **Nhóm 1: Các phương pháp nhúng CSS (Exercise 4.1 – 4.3)**
  * **Exercise 4.1 (`EX1`):** Sử dụng thuộc tính `style` trực tiếp trên thẻ HTML (Inline CSS) để đổi màu chữ và màu nền.
  * **Exercise 4.2 (`EX2`):** Tạo file mới từ bài 4.1, chuyển định dạng vào thẻ `<style>` trong `<head>` (Embedded CSS) và kiểm tra tính ghi đè quy tắc.
  * **Exercise 4.3 (`EX3`):** Tách toàn bộ mã định dạng sang file `.css` độc lập và liên kết bằng thẻ `<link>` (External CSS).

* **Nhóm 2: Bộ chọn CSS – Selectors (Exercise 4.4 – 4.7)**
  * **Exercise 4.4 (`EX4`):** Áp dụng bộ chọn theo tên thẻ, `.class` và `#id` cho khu vực đánh giá (Reviews).
  * **Exercise 4.5 (`EX5`):** Lọc và định dạng các phần tử dựa trên sự tồn tại hoặc giá trị chuỗi của thuộc tính HTML (`[title]`, `[title^="..."]`).
  * **Exercise 4.6 (`EX6`):** Định dạng các trạng thái liên kết (`:link`, `:visited`, `:hover`) và biến danh sách `<ul>` thành thanh menu điều hướng ngang.
  * **Exercise 4.7 (`EX7`):** Sử dụng bộ chọn theo quan hệ phân cấp cây HTML: hậu duệ (` `), con trực tiếp (`>`), anh em liền kề (`+`) và anh em cùng cấp (`~`).

* **Nhóm 3: Cascade, Box Model và Hình nền (Exercise 4.8 – 4.10)**
  * **Exercise 4.8 (`EX8`):** Kiểm chứng độ đặc hiệu (Specificity) và thứ tự ưu tiên giữa Inline, ID, Class và Element selector.
  * **Exercise 4.9 (`EX9`):** Thực hiện CSS Reset cơ bản và áp dụng `margin`, `border`, `padding` theo mô hình hộp CSS Box Model.
  * **Exercise 4.10 (`EX10`):** Thiết lập màu nền, khung bo góc và vận dụng `background-position` để cắt icon từ ảnh tổng hợp (CSS Sprite).

* **Nhóm 4: Định dạng kiểu chữ và đoạn văn – Typography (Exercise 4.11 – 4.13)**
  * **Exercise 4.11 (`EX11`):** Thiết lập kích thước chữ linh hoạt kết hợp đơn vị tuyệt đối (`px`) và tương đối (`rem`, `%`).
  * **Exercise 4.12 (`EX12`):** Nhúng và sử dụng bộ font trực tuyến từ Google Fonts (`Lobster` và `Lato`) kèm font dự phòng.
  * **Exercise 4.13 (`EX13`):** Căn chỉnh lề văn bản (`text-align`), thụt đầu dòng (`text-indent`), giãn dòng (`line-height`), giãn chữ (`letter-spacing`) và đổ bóng tiêu đề (`text-shadow`).

---

## 5. Đường dẫn triển khai (GitHub Pages)
* **Trang chủ bài thực hành (`CSS-CoBan`):** [https://huy462000.github.io/Baitapvenha1/CSS-CoBan/](https://huy462000.github.io/Baitapvenha1/CSS-CoBan/)
* **Repository GitHub:** [https://github.com/Huy462000/Baitapvenha1](https://github.com/Huy462000/Baitapvenha1)

---

## 6. Hướng dẫn truy cập các bài thực hành
1. **Truy cập trực tuyến qua GitHub Pages:**
   * Mở đường dẫn trang chủ `https://huy462000.github.io/Baitapvenha1/CSS-CoBan/` trên trình duyệt web (máy tính hoặc điện thoại).
   * Chọn trực tiếp vào từng thẻ/nút liên kết tương ứng từ **Ex 4.1** đến **Ex 4.13** để xem kết quả hiển thị thực tế.
2. **Chạy trực tiếp trên máy cá nhân (Local):**
   * Clone hoặc tải mã nguồn repository về máy.
   * Mở file `CSS-CoBan/index.html` bằng trình duyệt bất kỳ (Chrome, Edge, Firefox) hoặc mở qua tiện ích **Live Server** trên VS Code để kiểm tra toàn bộ giao diện và đường dẫn nội bộ.