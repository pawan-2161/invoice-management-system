import qrcode

def create_qr(text,path):
    img=qrcode.make(text)
    img.save(path)

    upi="upi://pay?pa=company@upi"
    create_qr(upi,"media/qr.png" )


