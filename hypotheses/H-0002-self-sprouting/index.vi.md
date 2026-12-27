---
lang: vi
source: index.en.md
source_hash: "8226ca2945d2"
translated_by: {human: "@sesshomaru996", ai: "Codex"}
checked_by: "@sesshomaru996"
---
# Chuỗi biết tự sao chép có thể tự xuất hiện không?

**Trong một câu.** Theo luật thông thường của mô hình, chuỗi biết tự sao chép nảy mầm trong khoảng một nửa số vũ trụ dù không ai gieo sẵn.

**Điều đã quan sát được.** Chuyện này xảy ra ở {{claim.value.sprouted}} trong số {{claim.value.universes}} vũ trụ đầu tiên.

**Điều gì cho thấy ý này sai.** Đếm xem từ vũ trụ số {{T1.data.first}} đến số {{T1.data.last}} có bao nhiêu vũ trụ nảy mầm. Nếu có từ {{T1.counts.refuted_low}} trở xuống hoặc từ {{T1.counts.refuted_high}} trở lên thì giả thuyết bị bác bỏ. Nếu có từ {{T1.counts.compatible_min}} đến {{T1.counts.compatible_max}} thì kết quả phù hợp với giả thuyết nhưng chưa chứng minh được nó. Các trường hợp còn lại chưa đủ để kết luận.

**Điều chưa nói.** Kết quả chỉ áp dụng cho mô hình. Nó không nói gì về vũ trụ thật.

**Bạn tự chạy thử.** `python tools/run.py H-0002 T1`
