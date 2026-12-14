"""SmartPhone Store • FastAPI + SQLite. Run from any directory."""
import hashlib, hmac, json, os, re, secrets, sqlite3, time
from pathlib import Path
from contextlib import closing
from fastapi import FastAPI, HTTPException, Request, Response, Depends
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field, ConfigDict

ROOT = Path(__file__).resolve().parent
DB = os.environ.get("STORE_DB", str(ROOT / "store.sqlite3"))
app = FastAPI(title="SmartPhone Store")

def connect():
    c = sqlite3.connect(DB, timeout=10)
    c.row_factory = sqlite3.Row
    c.execute("PRAGMA foreign_keys=ON")
    return c

def init():
    with closing(connect()) as c, c:
        c.executescript((ROOT / "schema.sql").read_text(encoding="utf8"))
        c.execute("BEGIN IMMEDIATE")
        if not c.execute("SELECT 1 FROM products").fetchone():
            for p in json.loads((ROOT/"products.json").read_text(encoding="utf8")):
                c.execute("INSERT INTO products(id,data,stock) VALUES(?,?,?)",
                          (p["id"], json.dumps(p, ensure_ascii=False), 20))

init()
def check(ok, message, status=400):
    if not ok:
        raise HTTPException(status, message)

@app.middleware("http")
async def guard(request: Request, call_next):
    if request.method != "GET" and (
        request.headers.get("content-type","").split(";")[0] != "application/json"
        or request.headers.get("sec-fetch-site") == "cross-site"):
        return JSONResponse({"detail":"Yêu cầu không hợp lệ"},403)
    result = await call_next(request)
    if request.url.path.startswith("/api/"):
        result.headers["Cache-Control"]="no-store"
    return result

def digest(raw):
    return hashlib.sha256(raw.encode()).hexdigest()

def password_hash(password, salt):
    return hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt), 600000).hex()

def add_user(c, name, password, admin=False):
    name=name.strip().lower()
    check(re.fullmatch(r"[a-z0-9_.-]{3,40}",name),"Tên tài khoản cần 3–40 ký tự a-z, 0-9, dấu chấm, gạch ngang hoặc gạch dưới.")
    check(8<=len(password)<=128,"Mật khẩu cần 8–128 ký tự.")
    salt=secrets.token_hex(16)
    try:
        c.execute("INSERT INTO users(name,salt,pw,admin) VALUES(?,?,?,?)",
                  (name,salt,password_hash(password,salt),int(admin)))
    except sqlite3.IntegrityError:
        raise HTTPException(409,"Tên tài khoản đã tồn tại.")

class Credentials(BaseModel):
    name: str
    password: str = Field(min_length=8,max_length=128)

@app.post("/api/register")
def register(data: Credentials):
    with closing(connect()) as c, c:
        add_user(c,data.name,data.password)
    return {"ok":True}

@app.post("/api/login")
def login(data: Credentials,response: Response):
    with closing(connect()) as c, c:
        u=c.execute("SELECT * FROM users WHERE name=?", (data.name.strip().lower(),)).fetchone()
        check(u and hmac.compare_digest(u["pw"], password_hash(data.password,u["salt"])),
              "Sai tài khoản hoặc mật khẩu.",401)
        check(not c.execute("SELECT uid FROM locked_users WHERE uid=?",(u["id"],)).fetchone(),"Tài khoản đã bị khóa.",403)
        token=secrets.token_urlsafe(32)
        c.execute("DELETE FROM sessions WHERE expires<=?",(time.time(),))
        c.execute("INSERT INTO sessions VALUES(?,?,?)",(digest(token),u["id"],time.time()+86400))
        response.set_cookie("sid",token,max_age=86400,httponly=True,samesite="lax",
                            secure=os.getenv("HTTPS_ONLY")=="1")
        return {"name":u["name"],"admin":u["admin"]}

@app.post("/api/logout")
def logout(request: Request,response: Response):
    with closing(connect()) as c, c:
        c.execute("DELETE FROM sessions WHERE token=?",(digest(request.cookies.get("sid","")),))
    response.delete_cookie("sid")
    return {"ok":True}

@app.get("/api/me")
def me(request: Request):
    with closing(connect()) as c:
        user=c.execute("""SELECT id,name,admin FROM users JOIN sessions ON id=uid
                          WHERE uid NOT IN (SELECT uid FROM locked_users) AND token=? AND expires>?""",
                       (digest(request.cookies.get("sid","")),time.time())).fetchone()
        return dict(user) if user else None

def member(u=Depends(me)):
    check(u,"Vui lòng đăng nhập lại.",401)
    return u

def manager(u=Depends(member)):
    check(u["admin"],"Chỉ dành cho quản trị viên.",403)
    return u

def product(row):
    p=dict(json.loads(row["data"]),id=row["id"],stock=row["stock"],active=row["active"])
    p.setdefault("units",split_stock(p,p["stock"]))
    return p

@app.get("/api/products")
def products():
    with closing(connect()) as c:
        return [product(r) for r in c.execute("SELECT * FROM products WHERE active=1")]

class Form(BaseModel):
    model_config=ConfigDict(str_strip_whitespace=True,strict=True)
def split_stock(p,total):
    n=len(p["colors"])*len(p["storageOptions"])
    return [total//n+int(i<total%n) for i in range(n)]

def adjust(c,p,color,variant,amount):
    i=color*len(p["storageOptions"])+variant
    check(p["units"][i]+amount>=0,"Phiên bản này không đủ hàng. Hãy cập nhật giỏ.",409)
    p["units"][i]+=amount
    c.execute("UPDATE products SET data=json_set(data,'$.units',json(?)),stock=stock+? WHERE id=?",
              (json.dumps(p["units"]),amount,p["id"]))

class Profile(Form):
    customer:str=Field(min_length=2,max_length=80)
    phone:str=Field(pattern=r"^0[0-9]{9}$")
    address:str=Field(min_length=5,max_length=250)

@app.get("/api/profile")
def profile(u=Depends(member)):
    with closing(connect()) as c:
        row=c.execute("SELECT * FROM profiles WHERE uid=?",(u["id"],)).fetchone()
        return dict(row) if row else {}

@app.post("/api/profile")
def save_profile(data:Profile,u=Depends(member)):
    with closing(connect()) as c,c:
        c.execute("INSERT OR REPLACE INTO profiles VALUES(?,?,?,?)",(u["id"],data.customer,data.phone,data.address))
    return {"ok":True}

class Password(BaseModel):
    current:str=Field(max_length=128)
    new:str=Field(min_length=8,max_length=128)

@app.post("/api/password")
def change_password(data:Password,u=Depends(member)):
    with closing(connect()) as c,c:
        c.execute("BEGIN IMMEDIATE")
        r=c.execute("SELECT * FROM users WHERE id=?",(u["id"],)).fetchone()
        check(hmac.compare_digest(r["pw"],password_hash(data.current,r["salt"])),"Sai mật khẩu hiện tại.")
        check(data.new!=data.current,"Mật khẩu mới phải khác mật khẩu cũ.")
        salt=secrets.token_hex(16)
        c.execute("UPDATE users SET salt=?,pw=? WHERE id=?",(salt,password_hash(data.new,salt),u["id"]))
        c.execute("DELETE FROM sessions WHERE uid=?",(u["id"],))
    return {"ok":True}

class Review(Form):
    stars:int=Field(ge=1,le=5)
    body:str=Field(min_length=2,max_length=500)

@app.get("/api/reviews/{pid}")
def reviews(pid:int):
    with closing(connect()) as c:
        return [dict(r) for r in c.execute("SELECT stars,body FROM reviews WHERE pid=?",(pid,))]

@app.post("/api/reviews/{pid}")
def review(pid:int,data:Review,u=Depends(member)):
    with closing(connect()) as c,c:
        check(c.execute("SELECT 1 FROM orders o JOIN lines l ON o.id=l.oid WHERE o.uid=? AND l.pid=? AND o.state='done'",(u["id"],pid)).fetchone(),"Chỉ khách đã nhận máy mới được đánh giá.",403)
        c.execute("INSERT OR REPLACE INTO reviews VALUES(?,?,?,?)",(u["id"],pid,data.stars,data.body))
    return {"ok":True}

@app.post("/api/admin/photo")
def photo(data:dict[str,str],u=Depends(manager)):
    import base64,io
    from PIL import Image,ImageOps
    raw=data.get("data","")
    check(len(raw)<7000000,"Ảnh tối đa 5 MB.")
    try:
        im=Image.open(io.BytesIO(base64.b64decode(raw,validate=True)),formats=["PNG","JPEG","WEBP"])
        if im.width*im.height>16000000:
            raise ValueError()
        im=ImageOps.exif_transpose(im).convert("RGB")
        im.thumbnail((1200,1200))
    except Exception:
        raise HTTPException(400,"Ảnh không hợp lệ hoặc vượt 16 megapixel.")
    name=secrets.token_hex(12)+".jpg"
    im.save(ROOT/"web/images"/name,quality=90)
    return {"name":name}

@app.get("/api/payment")
def payment():
    return {"qr":(ROOT/"bank.webp").is_file()}

class Line(Form):
    id:int
    color:int=Field(ge=0)
    option:int=Field(ge=0)
    qty:int=Field(ge=1,le=99)
    price:int
class Checkout(Form):
    transfer:bool=False
    customer:str=Field(min_length=2,max_length=80)
    phone:str=Field(pattern=r"^0[0-9]{9}$")
    address:str=Field(min_length=5,max_length=250)
    items:list[Line]=Field(min_length=1,max_length=100)
    key:str=Field(min_length=10,max_length=80)

@app.post("/api/orders")
def checkout(data:Checkout,u=Depends(member)):
    with closing(connect()) as c, c:
        c.execute("BEGIN IMMEDIATE")
        old=c.execute("SELECT id FROM orders WHERE uid=? AND request_key=?",(u["id"],data.key)).fetchone()
        if old:
            return {"id":old["id"]}
        total=0
        check(not data.transfer or payment()["qr"],"Chưa cấu hình QR.")
        lines=[]
        for item in data.items:
            row=c.execute("SELECT * FROM products WHERE active=1 AND id=?",(item.id,)).fetchone()
            check(row and row["stock"]>=item.qty,"Sản phẩm đã ẩn hoặc không đủ hàng. Hãy cập nhật giỏ.",409)
            p=product(row)
            check(item.color<len(p["colors"]) and item.option<len(p["storageOptions"]),"Phiên bản không hợp lệ.")
            color=p["colors"][item.color]["name"]
            opt=p["storageOptions"][item.option]
            price=p["price"]+opt["priceAdd"]
            check(price==item.price,"Giá đã thay đổi. Hãy tải lại trang.",409)
            total+=price*item.qty
            lines.append((item.id,p["name"],color,opt["capacity"],price,item.qty))
            adjust(c,p,item.color,item.option,-item.qty)
        oid=c.execute("""INSERT INTO orders(uid,customer,phone,address,total,request_key)
                         VALUES(?,?,?,?,?,?)""",(u["id"],data.customer,data.phone,data.address,total,data.key)).lastrowid
        c.executemany("INSERT INTO lines VALUES(?,?,?,?,?,?,?)",[(oid,*line) for line in lines])
        if data.transfer:
            c.execute("INSERT INTO transfers(oid) VALUES(?)",(oid,))
        return {"id":oid}

def history(c,uid=None):
    rows=c.execute("SELECT orders.*,transfers.paid FROM orders LEFT JOIN transfers ON transfers.oid=orders.id WHERE ? IS NULL OR uid=? ORDER BY id DESC",(uid,uid))
    return [dict(o,items=[dict(i) for i in c.execute("SELECT * FROM lines WHERE oid=?",(o["id"],))]) for o in rows]

@app.get("/api/orders")
def orders(u=Depends(member)):
    with closing(connect()) as c:
        return history(c,u["id"])

@app.post("/api/orders/{oid}/{action}")
def transition(oid:int,action:str,u=Depends(member)):
    with closing(connect()) as c, c:
        c.execute("BEGIN IMMEDIATE")
        o=c.execute("SELECT * FROM orders WHERE id=?",(oid,)).fetchone()
        check(o and (o["uid"]==u["id"] or u["admin"]),"Không tìm thấy đơn.",404)
        state=o["state"]
        qr=c.execute("SELECT paid FROM transfers WHERE oid=?",(oid,)).fetchone()
        if qr and action=="confirmed":
            check(u["admin"] and state=="new","Không thể xác nhận.",403)
            c.execute("UPDATE transfers SET paid=1 WHERE oid=?",(oid,))
        if action=="cancel":
            check(not qr or u["admin"],"Liên hệ cửa hàng để kiểm tra giao dịch trước khi hủy.",403)
            check(state=="new","Chỉ được hủy đơn chờ xác nhận.",409)
            for i in c.execute("SELECT * FROM lines WHERE oid=?",(oid,)):
                p=product(c.execute("SELECT * FROM products WHERE id=?",(i["pid"],)).fetchone())
                ci=next(j for j,col in enumerate(p["colors"]) if col["name"]==i["color"])
                vi=next(j for j,opt in enumerate(p["storageOptions"]) if opt["capacity"]==i["variant"])
                adjust(c,p,ci,vi,i["qty"])
        else:
            check(u["admin"],"Không có quyền.",403)
            check({"new":"confirmed","confirmed":"shipping","shipping":"done"}.get(state)==action,"Trạng thái không hợp lệ.",409)
        c.execute("UPDATE orders SET state=? WHERE id=?",(action,oid))
    return {"ok":True}

@app.get("/api/admin")
def dashboard(u=Depends(manager)):
    with closing(connect()) as c:
        return {"orders":history(c),"products":[product(r) for r in c.execute("SELECT * FROM products")],
                "users":[dict(r) for r in c.execute("SELECT id,name,admin, id IN (SELECT uid FROM locked_users) AS disabled FROM users")]}

class Edit(Form):
    units:list[int]|None=None
    previous:list[int]|None=None
    id:int=0
    name:str=Field(min_length=2,max_length=120)
    price:int=Field(gt=0,le=1000000000)
    stock:int=Field(ge=0,le=1000000)
    active:bool
    brand:str=Field(min_length=1,max_length=30)
    category:str
    image:str
    keywords:str=Field(max_length=300)
    variant:str=Field(max_length=250)
    colors:str=Field(default="Tiêu chuẩn",max_length=250)

@app.post("/api/admin/product")
def edit(data:Edit,u=Depends(manager)):
    check(data.category in ("PHONE","ACCESSORY"),"Sai nhóm.")
    check(Path(data.image).name==data.image and (ROOT/"web/images"/data.image).is_file(),"Chọn ảnh trong thư mục web/images.")
    with closing(connect()) as c, c:
        c.execute("BEGIN IMMEDIATE")
        img="images/"+data.image
        if data.id:
            row=c.execute("SELECT * FROM products WHERE id=?",(data.id,)).fetchone()
            check(row,"Không tìm thấy sản phẩm.",404)
            p=json.loads(row["data"])
            before=product(row)["units"]
            check(data.previous==before,"Tồn kho đã thay đổi, tải lại trước khi sửa.",409)
            check(data.units is not None and len(data.units)==len(before) and min(data.units)>=0 and sum(data.units)==data.stock,"Số lượng không hợp lệ.")
            p["units"]=data.units
            if img!=p["image"]:
                for col in p["colors"]:
                    col["image"]=img
            if p["price"]!=data.price:
                p["oldPrice"]=data.price
        else:
            colors=list(dict.fromkeys(v.strip() for v in data.colors.split(",") if v.strip())) or ["Tiêu chuẩn"]
            options=[]
            for entry in data.variant.split(","):
                capacity,_,delta=entry.partition(":")
                check(re.fullmatch(r"[+-]?[0-9]{1,9}",delta.strip() or "0"),"Mức điều chỉnh giá phải là số.")
                options.append(dict(capacity=capacity.strip() or "Tiêu chuẩn",priceAdd=int(delta.strip() or 0)))
            check(len({o["capacity"] for o in options})==len(options) and len(colors)*len(options)<=60 and any(o["priceAdd"]==0 for o in options),"Cần tên phiên bản khác nhau, ít nhất một giá gốc và tối đa 60 tổ hợp.")
            p=dict(colors=[dict(name=name,image=img) for name in colors],storageOptions=options,specs={},tagType="NEW",oldPrice=data.price)
        check(all(data.price+s["priceAdd"]>0 for s in p["storageOptions"]),"Giá phiên bản phải dương.")
        p.update(name=data.name,brand=data.brand.upper(),image=img,category=data.category,price=data.price,
                 keywords=[k.strip() for k in data.keywords.split(",") if k.strip()])
        args=(json.dumps(p,ensure_ascii=False),data.stock,data.active)
        if data.id:
            c.execute("UPDATE products SET data=?,stock=?,active=? WHERE id=?",(*args,data.id))
        else:
            c.execute("INSERT INTO products(data,stock,active) VALUES(?,?,?)",args)
    return {"ok":True}
@app.post("/api/admin/user/{uid}")
def lock_user(uid:int,data:dict[str,bool],u=Depends(manager)):
    check("locked" in data,"Thiếu trạng thái.")
    with closing(connect()) as c,c:
        check(c.execute("SELECT 1 FROM users WHERE id=? AND admin=0",(uid,)).fetchone(),"Chỉ áp dụng cho khách hàng.")
        if data["locked"]:
            c.execute("INSERT OR IGNORE INTO locked_users VALUES(?)",(uid,))
            c.execute("DELETE FROM sessions WHERE uid=?",(uid,))
        else:
            c.execute("DELETE FROM locked_users WHERE uid=?",(uid,))
    return {"ok":True}

@app.get("/api/export")
def export(u=Depends(manager)):
    from io import BytesIO
    from openpyxl import Workbook
    from openpyxl.styles import Font,PatternFill
    book=Workbook()
    sheet=book.active
    sheet.title="Đơn hàng"
    sheet.append(["Mã đơn","Ngày tạo UTC","Trạng thái","Giá trị","Doanh thu","Phương thức","Xác nhận QR"])
    inventory=book.create_sheet("Tồn kho")
    inventory.append(["Mã","Tên sản phẩm","Giá cơ sở","Tồn kho","Hiển thị"])
    with closing(connect()) as c:
        for o in history(c):
            sheet.append([o["id"],o["created"],o["state"],o["total"],o["total"] if o["state"]=="done" else 0,"COD" if o["paid"] is None else "VietQR","Đã nhận" if o["paid"] else "—"])
        for r in c.execute("SELECT * FROM products"):
            p=product(r)
            inventory.append([p["id"],p["name"],p["price"],p["stock"],"Có" if p["active"] else "Ẩn"])
            inventory.cell(inventory.max_row,2).data_type="s"
    for ws in book:
        ws.freeze_panes="A2"
        ws.auto_filter.ref=ws.dimensions
        for cell in ws[1]:
            cell.font=Font(bold=True,color="FFFFFF")
            cell.fill=PatternFill("solid",fgColor="153858")
            ws.column_dimensions[cell.column_letter].width=50 if cell.column==2 else 21
    stream=BytesIO()
    book.save(stream)
    return Response(stream.getvalue(),media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",headers={"Content-Disposition":"attachment; filename=Store.xlsx"})

@app.get("/api/qr/{oid}")
def qr_image(oid:int,u=Depends(member)):
    with closing(connect()) as c:
        check(c.execute("SELECT 1 FROM orders o JOIN transfers t ON t.oid=o.id WHERE o.id=? AND o.uid=? AND o.state='new' AND t.paid=0",(oid,u["id"])).fetchone(),"Không có QR cho đơn này.",404)
    check(payment()["qr"],"Chưa có QR.",404)
    return Response((ROOT/"bank.webp").read_bytes(),media_type="image/webp")
app.mount("/",StaticFiles(directory=ROOT/"web",html=True))
