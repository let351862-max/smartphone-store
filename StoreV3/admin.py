from getpass import getpass
from fastapi import HTTPException
from app import connect,closing,add_user
try:
    with closing(connect()) as c,c:
        add_user(c,input("Tên quản trị viên: "),getpass("Mật khẩu (8–128 ký tự, ẩn khi gõ): "),True)
    print("Đã tạo quản trị viên.")
except HTTPException as e:
    print(e.detail)
