import os,tempfile,unittest
from pathlib import Path
from fastapi.testclient import TestClient
if "DATABASE_URL" in os.environ:
    raise RuntimeError("Run tests in an isolated environment without DATABASE_URL")
import app

class StoreTest(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        old=app.DB
        self.addCleanup(setattr,app,"DB",old)
        app.DB=str(Path(self.tmp.name)/"test.sqlite3")
        app.init()
        with app.closing(app.connect()) as c,c:
            app.add_user(c,"owner","Demo12345",True)
        self.a=TestClient(app.app)
        self.b=TestClient(app.app)
        self.login(self.a,"owner")
        self.login(self.b,"buyer",True)
        self.data=dict(customer="Nguyen A",phone="0900000000",address="Dia chi demo",key="purchase001",
                       items=[dict(id=1,color=0,option=2,price=8490000,qty=2)])
    def login(self,client,name,register=False):
        data=dict(name=name,password="Demo12345")
        if register:
            self.assertEqual(client.post("/api/register",json=data).status_code,200)
            self.assertEqual(client.post("/api/register",json=data).status_code,409)
        self.assertEqual(client.post("/api/login",json=data).status_code,200)
    def order(self):
        return self.b.post("/api/orders",json=self.data)
    def stock(self):
        return self.b.get("/api/products").json()[0]["stock"]
    def test_catalog(self):
        rows=self.b.get("/api/products").json()
        self.assertEqual(len(rows),33)
        for p in rows:
            for v in [p]+p["colors"]:
                self.assertTrue((app.ROOT/"web"/v["image"]).exists())
            self.assertTrue(any(i["priceAdd"]==0 for i in p["storageOptions"]))
    def test_login(self):
        self.assertEqual(self.b.get("/api/admin").status_code,403)
        self.b.post("/api/logout",json={})
        self.assertEqual(self.order().status_code,401)
        self.assertEqual(self.b.post("/api/login",json=dict(name="buyer",password="wrongpass")).status_code,401)
    def test_cancel(self):
        self.assertEqual(self.order().json(),{"id":1})
        self.assertEqual(self.order().json(),{"id":1})
        self.assertEqual(self.stock(),18)
        self.assertEqual(self.b.get("/api/orders").json()[0]["total"],16980000)
        other=TestClient(app.app)
        self.login(other,"second",True)
        self.assertEqual(other.get("/api/orders").json(),[])
        for client,code in [(other,404),(self.b,200),(self.b,409)]:
            self.assertEqual(client.post("/api/orders/1/cancel",json={}).status_code,code)
        self.assertEqual(self.stock(),20)
    def test_done(self):
        self.order()
        for client,act,status in [(self.b,"confirmed",403),(self.a,"done",409),(self.a,"confirmed",200),(self.b,"cancel",409),(self.a,"shipping",200),(self.a,"done",200)]:
            self.assertEqual(client.post("/api/orders/1/"+act,json={}).status_code,status)
        self.assertEqual(self.a.get("/api/admin").json()["orders"][0]["state"],"done")
    def test_rollback(self):
        item=self.data["items"][0]
        self.data["items"].append(dict(item,qty=19))
        self.assertEqual(self.order().status_code,409)
        self.assertEqual(self.stock(),20)
        item["price"]=1
        self.assertEqual(self.order().status_code,409)
        self.assertEqual(self.stock(),20)
    def test_inventory(self):
        data=dict(id=0,name="Demo",price=5000000,stock=8,active=True,brand="Apple",category="PHONE",image="iphone-xsm.jpg",keywords="pin",variant="64GB")
        url="/api/admin/product"
        self.assertEqual(self.b.post(url,json=data).status_code,403)
        self.assertEqual(self.a.post(url,json=data).status_code,200)
        data.update(id=34,active=False,units=[8],previous=[8])
        self.assertEqual(self.a.post(url,json=data).status_code,200)
        self.assertEqual(len(self.b.get("/api/products").json()),33)
    def test_export(self):
        import io,openpyxl
        self.order()
        self.assertEqual(self.b.get('/api/export').status_code,403)
        w=openpyxl.load_workbook(io.BytesIO(self.a.get('/api/export').content))
        self.assertEqual(w.active['E2'].value,0)
        self.assertEqual(w.worksheets[1].max_row,34)
    def test_lock(self):
        self.assertEqual(self.a.post('/api/admin/user/2',json={'locked':True}).status_code,200)
        self.assertEqual(self.order().status_code,401)
        self.assertEqual(self.a.post('/api/admin/user/2',json={'locked':False}).status_code,200)
        self.login(self.b,'buyer')
    def test_variant(self):
        units=lambda:self.b.get("/api/products").json()[0]["units"]
        before=units()
        self.assertEqual(sum(before),20)
        self.data["items"][0]["qty"]=before[2]+1
        self.assertEqual(self.order().status_code,409)
        self.data["items"][0]["qty"]=1
        self.assertEqual(self.order().status_code,200)
        after=before.copy()
        after[2]-=1
        self.assertEqual(units(),after)
        self.b.post("/api/orders/1/cancel",json={})
        self.assertEqual(units(),before)
    def test_profile(self):
        data={k:self.data[k] for k in ("customer","phone","address")}
        self.assertEqual(self.b.post("/api/profile",json=data).status_code,200)
        self.assertEqual(self.b.get("/api/profile").json()["phone"],data["phone"])
        self.assertEqual(self.a.get("/api/profile").json(),{})
    def test_password(self):
        change={"current":"Demo12345","new":"another-pass"}
        self.assertEqual(self.b.post("/api/password",json=change).status_code,200)
        self.assertIsNone(self.b.get("/api/me").json())
        self.assertEqual(self.b.post("/api/login",json={"name":"buyer","password":change["new"]}).status_code,200)
    def test_review(self):
        data={"stars":5,"body":"Tốt"}
        self.assertEqual(self.b.post("/api/reviews/1",json=data).status_code,403)
        self.order()
        for state in ["confirmed","shipping","done"]:
            self.a.post("/api/orders/1/"+state,json={})
        self.assertEqual(self.b.post("/api/reviews/1",json=data).status_code,200)
        self.assertEqual(self.b.get("/api/reviews/1").json(),[data])
    def test_qr(self):
        from unittest.mock import patch
        self.data["transfer"]=True
        with patch.object(app,"payment",return_value={"qr":False}):
            self.assertEqual(self.order().status_code,400)
        with patch.object(app,"payment",return_value={"qr":True}):
            self.assertEqual(self.order().status_code,200)
        self.assertEqual(self.b.post("/api/orders/1/cancel",json={}).status_code,403)
        self.assertEqual(self.a.post("/api/orders/1/confirmed",json={}).status_code,200)
        self.assertEqual(self.b.get("/api/orders").json()[0]["paid"],1)
    def test_photo(self):
        import base64
        from unittest.mock import patch
        raw=(app.ROOT/"web/images/iphone-xsm.jpg").read_bytes()
        folder=Path(self.tmp.name)
        (folder/"web/images").mkdir(parents=True)
        with patch.object(app,"ROOT",folder):
            self.assertEqual(self.b.post("/api/admin/photo",json={"data":"invalid"}).status_code,403)
            self.assertEqual(self.a.post("/api/admin/photo",json={"data":"invalid"}).status_code,400)
            name=self.a.post("/api/admin/photo",json={"data":base64.b64encode(raw).decode()}).json()["name"]
            self.assertTrue((folder/"web/images"/name).is_file())

    def test_qr_private(self):
        from unittest.mock import patch
        folder=Path(self.tmp.name)
        (folder/"bank.webp").write_bytes(b"demo")
        self.data["transfer"]=True
        with patch.object(app,"ROOT",folder):
            self.assertEqual(self.order().status_code,200)
            self.assertEqual(self.a.get("/api/qr/1").status_code,404)
            self.assertEqual(self.b.get("/api/qr/1").content,b"demo")
            self.a.post("/api/orders/1/confirmed",json={})
            self.assertEqual(self.b.get("/api/qr/1").status_code,404)
    def test_new_variants(self):
        data=dict(name="Máy thử",brand="Demo",category="PHONE",keywords="pin",price=2000000,stock=7,active=True,colors="Đen,Trắng",variant="64GB:0,128GB:500000",image="iphone-xsm.jpg")
        self.assertEqual(self.a.post("/api/admin/product",json=data).status_code,200)
        p=self.b.get("/api/products").json()[-1]
        self.assertEqual(p["units"],[2,2,2,1])
        self.assertEqual(p["storageOptions"][1]["priceAdd"],500000)
