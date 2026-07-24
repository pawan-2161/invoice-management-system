from io import BytesIO
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import Image
from reportlab.platypus import (
    SimpleDocTemplate,
    Table,
    TableStyle,
    Paragraph,
    Spacer,
)
from reportlab.pdfgen import canvas

class InvoicePDFGenerator:

    @staticmethod
    def generate(invoice):
        buffer = BytesIO()

        doc = SimpleDocTemplate(
            buffer,
            pagesize=A4,
        )

        elements = []

        styles = getSampleStyleSheet()

        company = Paragraph(
            f"""
            <b>{invoice.company_name}</b><br/>

            GST : {invoice.company_gstin}<br/>

            {invoice.company_address}
            """,
            styles["Heading2"],
        )

        elements.append(company)

        elements.append(Spacer(1, 20))

        table_data = [
                [
                "Product", "Qty", "Price", "GST","Total", ]
        ]
        for item in invoice.items.all():
            table_data.append(
                [ item.product.name, item.quantity, item.price, item.tax,  item.total, ]
            )
            table = Table(table_data) 
            table.setStyle(
            TableStyle(
            [("GRID",(0,0),(-1,-1),1,colors.black),
            ("BACKGROUND",(0,0),(-1,0),colors.lightgrey),
            ("FONTNAME",(0,0),(-1,0),"Helvetica-Bold"),
            ("BOTTOMPADDING",(0,0),(-1,0),10), ] ))
            elements.append(table)

        elements.append(Spacer(1,20))
        summary = Paragraph(
        f"""
        Subtotal : ₹{invoice.subtotal}<br/>
        GST : ₹{invoice.tax}<br/>
        Discount : ₹{invoice.discount}<br/>
        <b>Grand Total : ₹{invoice.grand_total}</b> """,
        styles["Heading2"] )
        elements.append(summary)

        elements.append(Spacer(1,20))
        terms = Paragraph(
        f"""
        <b>Terms & Conditions</b>
        <br/><br/>
        {invoice.terms}""",
        styles["BodyText"])
        elements.append(terms)
            
        customer = Paragraph(
            f"""
            <b>Bill To</b><br/>

            {invoice.customer_name}<br/>

            {invoice.customer_address}<br/>

            GST : {invoice.customer_gstin}
            """,
            styles["BodyText"],
        )
        elements.append(customer)

        elements.append(Spacer(1, 20))

        title = Paragraph(
            "<b>TAX INVOICE</b>",
            styles["Title"],
        )

        elements.append(title)

        elements.append(Spacer(1, 20))

        doc.build(elements)

        pdf = buffer.getvalue()

        buffer.close()

        if invoice.company.logo:
            logo = Image(
            invoice.company.logo.path,width=80,height=80, )
            elements.append(logo)       

        def add_watermark(canvas, doc):
            if doc.invoice.payment_status == "paid":
                canvas.saveState()
                canvas.setFont("Helvetica-Bold", 60)
                canvas.setFillGray(0.90)
                canvas.rotate(45)
                canvas.drawCentredString(  350,  0, "PAID" )
                canvas.restoreState()

            doc.build(
                elements,
                onFirstPage=add_watermark,)  

            invoice.status=="draft"

        if invoice.company.signature:
            Image(
                invoice.company.signature.path,width=120, height=50,
            )

        canvas.drawRightString( 550,20, f"Page {doc.page}")

        return pdf

       
    