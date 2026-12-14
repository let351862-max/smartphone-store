"""Copy the old database into a fresh V3 folder. No overwrite."""
from pathlib import Path
import sqlite3
from contextlib import closing
default=Path.home()/"Downloads"/"SmartPhone_Store"/"Store"/"store.sqlite3"
print("Dừng máy chủ cũ trước khi chuyển. Nếu đã dùng V2, nhập đúng tệp V2.")
print("Mặc định V1:",default)
raw=input("Kéo tệp store.sqlite3 cũ vào đây hoặc Enter để dùng đường dẫn mặc định: ").strip().strip('"')
source=Path(raw).resolve() if raw else default
dest=Path(__file__).resolve().parent/"store.sqlite3"
if not source.is_file() or dest.exists():
    raise SystemExit("Thiếu nguồn hoặc V3 đã có dữ liệu. Không ghi đè.")
with closing(sqlite3.connect(source.as_uri()+"?mode=ro",uri=True)) as old:
    tables={r[0] for r in old.execute("SELECT name FROM sqlite_master WHERE type='table'")}
    if not {'orders','users','products','sessions','lines'}<=tables:
        raise SystemExit("Sai cấu trúc dữ liệu V1.")
    with closing(sqlite3.connect(dest)) as new:
        old.backup(new)
        new.execute("DELETE FROM sessions")
        new.commit()
        print("Đã sao chép. Số đơn hàng:",new.execute("SELECT count(*) FROM orders").fetchone()[0])

import shutil
images=source.parent/"web"/"images"
if images.is_dir():
    for path in images.iterdir():
        if path.is_file() and path.suffix.lower() in {".jpg",".png",".jpeg",".webp"}:
            target=dest.parent/"web"/"images"/path.name
            if not target.exists():shutil.copy2(path,target)
