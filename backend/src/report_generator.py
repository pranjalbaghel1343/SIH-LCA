# backend/src/report_generator.py

from datetime import datetime
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, Image
from reportlab.lib.styles import getSampleStyleSheet
import matplotlib.pyplot as plt
import os

def generate_lca_report(user_inputs, predictions, out_file="LCA_Report.pdf"):
    """Takes user inputs, pre-calculated predictions, and generates a styled PDF report."""
    
    co2 = predictions['co2']
    water = predictions['water']
    energy = predictions['energy']

    # Generate a simple bar chart for the PDF
    plt.figure(figsize=(6, 3))
    impacts = {'CO₂ (kg/t)': co2, 'Energy (MJ/t)': energy, 'Water (m³/t)': water}
    plt.bar(impacts.keys(), impacts.values(), color=['#d9534f', '#f0ad4e', '#5bc0de'])
    plt.title("Predicted Environmental Impacts")
    plt.ylabel("Value")
    chart_path = "temp_chart.png"
    plt.savefig(chart_path, bbox_inches='tight')
    plt.close()

    # Build the PDF document using reportlab
    doc = SimpleDocTemplate(out_file, pagesize=A4)
    styles = getSampleStyleSheet()
    story = []
    
    story.append(Paragraph("<b>Life Cycle Assessment (LCA) Report</b>", styles["Title"]))
    story.append(Spacer(1, 12))
    
    # Header Info
    story.append(Paragraph(f"<b>Date:</b> {datetime.now().strftime('%Y-%m-%d %H:%M')}", styles["Normal"]))
    story.append(Paragraph(f"<b>Material:</b> {user_inputs['material']}", styles["Normal"]))
    story.append(Paragraph(f"<b>Process Route:</b> {user_inputs['route']}", styles["Normal"]))
    story.append(Paragraph(f"<b>Region:</b> {user_inputs['region']}", styles["Normal"]))
    story.append(Spacer(1, 12))

    # Results Table
    data = [
        ["Indicator", "Predicted Value"],
        ["CO₂ Emissions (kg/t)", f"{co2:.2f}"],
        ["Water Use (m³/t)", f"{water:.2f}"],
        ["Energy Use (MJ/t)", f"{energy:.2f}"],
        ["Scrap Content (%)", f"{user_inputs['scrap_pct']:.2f}"]
    ]
    table = Table(data, hAlign="LEFT")
    table.setStyle(TableStyle([
        ("BACKGROUND", (0,0), (-1,0), colors.darkslategray),
        ("TEXTCOLOR", (0,0), (-1,0), colors.whitesmoke),
        ("ALIGN", (0,0), (-1,-1), "CENTER"),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("GRID", (0,0), (-1,-1), 1, colors.black),
        ("BACKGROUND", (0,1), (-1,-1), colors.beige),
    ]))
    story.append(table)
    story.append(Spacer(1, 20))

    # Add chart image
    story.append(Paragraph("<b>Impact Visualization</b>", styles["h2"]))
    story.append(Image(chart_path, width=400, height=200))

    doc.build(story)
    
    # Clean up temporary chart file
    os.remove(chart_path)
    
    return out_file