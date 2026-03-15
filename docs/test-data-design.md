# Danh Sách Dữ Liệu Kiểm Thử (Test Data)

## 1. Test Data cho bảng Author
| author_id | name | Mục đích test |
| :--- | :--- | :--- |
| 1 | Robert Martin | dữ liệu hợp lệ |
| 2 | Martin Fowler | dữ liệu hợp lệ |
| 3 | Thomas Cormen | dữ liệu hợp lệ |
| 4 | J.K. Rowling | dữ liệu hợp lệ |
| 5 | `""` | test name rỗng |
| 6 | aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa | test quá dài |

---

## 2. Test Data cho bảng Publisher
| publisher_id | name | address | Mục đích |
| :--- | :--- | :--- | :--- |
| 1 | O'Reilly | USA | hợp lệ |
| 2 | Pearson | UK | hợp lệ |
| 3 | NXB Trẻ | Việt Nam | hợp lệ |
| 4 | `""` | USA | name rỗng |
| 5 | Pearson | `""` | address rỗng |

---

## 3. Test Data cho bảng Category
| category_id | category_name | Mục đích |
| :--- | :--- | :--- |
| 1 | Programming | hợp lệ |
| 2 | Science | hợp lệ |
| 3 | Novel | hợp lệ |
| 4 | IT | hợp lệ |
| 5 | `""` | test rỗng |

---

## 4. Test Data cho bảng Book
| book_id | title | author_id | publisher_id | category_id | quantity | available | Mục đích |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Clean Code | 1 | 1 | 1 | 10 | 10 | hợp lệ |
| 2 | Refactoring | 2 | 1 | 1 | 5 | 5 | hợp lệ |
| 3 | Algorithms | 3 | 2 | 2 | 3 | 3 | hợp lệ |
| 4 | Harry Potter | 4 | 3 | 3 | 20 | 20 | hợp lệ |
| 5 | Python Guide | 1 | 1 | 1 | 1 | 1 | Boundary |
| 6 | Empty Book | 1 | 1 | 1 | 0 | 0 | boundary |
| 7 | Invalid Book | 999 | 1 | 1 | 5 | 5 | author không tồn tại |
| 8 | `""` | 1 | 1 | 1 | 5 | 5 | title rỗng |
| 9 | Java | 1 | 1 | 1 | -3 | -3 | quantity âm |

---

## 5. Test Data cho bảng Reader
| reader_id | name | email | phone | address | Mục đích |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Nguyen Van A | a@gmail.com | 0901111111 | HCM | hợp lệ |
| 2 | Tran Thi B | b@gmail.com | 0902222222 | HN | hợp lệ |
| 3 | Le Van C | c@gmail.com | 0903333333 | DN | hợp lệ |
| 4 | Nguyen Van D | invalid_email | 0904444444 | HCM | email sai |
| 5 | `""` | e@gmail.com | 0905555555 | HCM | name rỗng |
| 6 | Nguyen Van F | f@gmail.com | `""` | HCM | phone rỗng |

---

## 6. Test Data cho bảng BorrowRecord
| borrow_id | reader_id | book_id | borrow_date | due_date | status | Mục đích |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | 1 | 1 | 2026-03-01 | 2026-03-10 | BORROWED | hợp lệ |
| 2 | 2 | 2 | 2026-03-02 | 2026-03-10 | BORROWED | hợp lệ |
| 3 | 1 | 3 | 2026-03-03 | 2026-03-10 | RETURNED | hợp lệ |
| 4 | 999 | 1 | 2026-03-04 | 2026-03-10 | BORROWED | reader sai |
| 5 | 1 | 999 | 2026-03-05 | 2026-03-10 | BORROWED | book sai |

---

## 7. Test Data cho bảng Reservation
| reservation_id | reader_id | book_id | reservation_date | status |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 2 | 1 | 2026-03-05 | WAITING |
| 2 | 3 | 2 | 2026-03-06 | WAITING |
| 3 | 1 | 3 | 2026-03-07 | CANCELLED |
| 4 | 999 | 1 | 2026-03-08 | WAITING |
| 5 | 1 | 999 | 2026-03-09 | WAITING |

---

## 8. Test Data cho bảng LibraryConfig
| id | max_borrow_days | fine_per_day | Mục đích |
| :--- | :--- | :--- | :--- |
| 1 | 14 | 5000 | hợp lệ |
| 2 | 30 | 10000 | hợp lệ |
| 3 | 0 | 5000 | boundary |
| 4 | -1 | 5000 | invalid |
