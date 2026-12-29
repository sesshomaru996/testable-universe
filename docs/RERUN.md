# Rerun test T1 on Windows

No tests run on this website. Download the project to your computer and type a command in a terminal (PowerShell).

This takes a computer with Windows 10 or 11, an internet connection and about 30 minutes or less. You need no account.

## Prepare your computer

1. **Python.** Get it from <https://www.python.org/downloads/> and run the installer. Say yes to what it offers.
2. **Node.js.** Get the LTS installer for Windows from <https://nodejs.org/en/download> and keep the default choices.
3. **The files.** Get the zip file: the one you were sent, or <https://github.com/sesshomaru996/testable-universe/archive/refs/heads/main.zip>. Right-click it, choose *Extract All*, and open the new folder. If there is only one folder inside, open that one too, until you see `tools` and `hypotheses`.
4. **PowerShell.** Click the address bar of that folder, type `powershell` and press Enter.
5. Check the two programs. Each command should print a version number. If Python asks to install a runtime, answer yes. If Windows says it does not recognize `py` or `node`, close PowerShell and do step 4 again. If it still does, run that installer again.

```powershell
py --version
```

```powershell
node --version
```

## Run T1

Run these two commands, one at a time.

```powershell
py -m pip install pyyaml
```

```powershell
py tools/run.py H-0001 T1
```

## Check the result

It worked if the last line says `agrees with the recorded runs`. The `value` should be within 0.05 of 2.3253.

The command prints numbers only. It draws no picture. Look on the hypothesis page for a picture, if there is one.

For another test, replace `H-0001 T1` with the two IDs shown on its page. `H-0002 T1` takes about nine minutes on a computer with twelve threads and longer on one with fewer threads.

## Send the result without Git

If you ran independently of the author, use this command instead of the last one. Replace @name with your public handle. If AI helped, add `--ai "tool and task"`.

```powershell
py tools/run.py H-0001 T1 --save --by "@name" --independent
```

On the open tests page, go to **Send a rerun result**, select H-0001, choose the new JSON named after `written:` in `hypotheses/*/results/`, complete the human check and send. Send the unedited file even if the numbers disagree. The owner reviews it privately before publication.

---

# Chạy lại phép thử T1 trên Windows

Không có phép thử nào chạy trên trang web này. Bạn tải dự án về máy rồi gõ lệnh trong cửa sổ dòng lệnh (PowerShell).

Bạn cần một máy Windows 10 hoặc 11, có mạng, và khoảng 30 phút trở xuống. Không cần tài khoản nào.

## Chuẩn bị máy tính

1. **Python.** Tải ở <https://www.python.org/downloads/> rồi chạy tệp cài. Nó hỏi gì thì đồng ý.
2. **Node.js.** Tải bản cài LTS cho Windows ở <https://nodejs.org/en/download>, giữ các lựa chọn mặc định.
3. **Tệp của dự án.** Lấy tệp zip: tệp bạn được gửi, hoặc tải ở <https://github.com/sesshomaru996/testable-universe/archive/refs/heads/main.zip>. Bấm chuột phải vào nó, chọn *Extract All*, rồi mở thư mục mới. Nếu bên trong chỉ có một thư mục thì mở tiếp, tới khi thấy `tools` và `hypotheses`.
4. **PowerShell.** Bấm vào thanh địa chỉ của thư mục đó, gõ `powershell` rồi Enter.
5. Kiểm hai chương trình. Mỗi lệnh phải in ra một số phiên bản. Python hỏi có cài bản chạy không thì đồng ý. Nếu Windows báo không nhận ra `py` hoặc `node`, đóng PowerShell rồi làm lại bước 4. Vẫn vậy thì chạy lại tệp cài của chương trình đó.

```powershell
py --version
```

```powershell
node --version
```

## Chạy T1

Chạy hai lệnh dưới đây, từng lệnh một.

```powershell
py -m pip install pyyaml
```

```powershell
py tools/run.py H-0001 T1
```

## Kiểm tra kết quả

Được là khi dòng cuối ghi `agrees with the recorded runs`. Số ở `value` phải lệch không quá 0,05 so với 2,3253.

Lệnh chỉ in ra các con số, không vẽ hình. Nếu có hình, bạn sẽ thấy trên trang giả thuyết.

Để chạy phép thử khác, thay `H-0001 T1` bằng hai mã ghi trên trang của phép thử đó. `H-0002 T1` mất khoảng chín phút trên máy có mười hai luồng xử lý, lâu hơn trên máy có ít luồng hơn.

## Gửi kết quả không cần Git

Nếu chạy độc lập với tác giả, hãy thay lệnh cuối bằng lệnh sau. Thay @name bằng bút danh công khai. Nếu có AI giúp, thêm `--ai "tên công cụ và việc đã làm"`.

```powershell
py tools/run.py H-0001 T1 --save --by "@name" --independent
```

Trên trang các phép thử đang mở, tới **Gửi kết quả chạy lại**, chọn H-0001, chọn tệp JSON mới có tên sau chữ `written:` trong `hypotheses/*/results/`, xác nhận bạn là người rồi gửi. Giữ nguyên tệp kể cả khi số khác nhau. Chủ dự án sẽ xem riêng trước khi công khai.
