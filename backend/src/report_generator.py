# backend/src/report_generator.py

import matplotlib
matplotlib.use('Agg')  # for headless servers

from datetime import datetime
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.platypus import (
    SimpleDocTemplate, Table, TableStyle, Paragraph,
    Spacer, Image, PageBreak
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
import matplotlib.pyplot as plt
import os
import pandas as pd
import tempfile
import shutil

# --- CALCULATION AND RECOMMENDATION FUNCTIONS ---

def calculate_ci(scrap_pct, co2, energy, baselines):
    co2_baseline = baselines.get('co2', co2)
    energy_baseline = baselines.get('energy', energy)
    co2_reduction = max(0, 1 - (co2 / co2_baseline)) if co2_baseline > 0 else 0
    energy_reduction = max(0, 1 - (energy / energy_baseline)) if energy_baseline > 0 else 0
    ci = (0.4 * (scrap_pct / 100.0) + 0.3 * co2_reduction + 0.3 * energy_reduction) * 100
    return max(0, min(ci, 100))

def calculate_lcpi(energy, co2, water, ci, max_values):
    e_norm = max(0, 1 - (energy / max_values['energy'])) if max_values['energy'] > 0 else 0
    co2_norm = max(0, 1 - (co2 / max_values['co2'])) if max_values['co2'] > 0 else 0
    water_norm = max(0, 1 - (water / max_values['water'])) if max_values['water'] > 0 else 0
    ci_norm = ci / 100.0
    w_co2, w_energy, w_water, w_ci = 0.4, 0.3, 0.1, 0.2
    lcpi = (w_co2 * co2_norm + w_energy * e_norm + w_water * water_norm + w_ci * ci_norm) / (
        w_co2 + w_energy + w_water + w_ci
    )
    return round(lcpi * 100, 2)

def generate_recommendation(predictions, scrap_pct):
    impacts = {"Global Warming Potential": predictions['co2'], "Energy Use": predictions['energy']}
    hotspot = max(impacts, key=impacts.get)
    if scrap_pct < 50:
        return f"The primary recommendation is to increase the **Recycled Content** from {scrap_pct}%. This is the most effective way to lower all environmental impacts."
    else:
        return f"The main environmental hotspot is **{hotspot}**. To further improve, focus on optimizing processes related to this impact."

# --- HELPER FUNCTION TO CREATE ANALYSIS CHARTS ---
def create_analysis_chart(data, y_key, y_label, color, filename):
    plt.figure(figsize=(7.5, 4))
    df = pd.DataFrame(data)
    plt.plot(df['scrap_pct'], df[y_key], color=color, linewidth=2.5)
    plt.grid(True, which='both', linestyle='--', linewidth=0.5)
    plt.title(f'{y_label} vs. Scrap Content', fontsize=14, weight='bold')
    plt.xlabel('Scrap Content (%)', fontsize=12)
    plt.ylabel(y_label, fontsize=12)
    plt.tight_layout()
    plt.savefig(filename, dpi=300)
    plt.close()
    return filename

# --- THE FINAL, UPGRADED PDF GENERATOR ---
def generate_lca_report(user_inputs, predictions, scores, analysis_data, raw_data, out_file="LCA_Report.pdf"):
    doc = SimpleDocTemplate(out_file, pagesize=letter)
    story = []
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(name='Justify', alignment=4))
    styles.add(ParagraphStyle(
        name='Recommendation', parent=styles['Normal'],
        backColor=colors.lightgoldenrodyellow, borderColor=colors.black,
        borderWidth=1, padding=10
    ))

    # --- Header ---
    story.append(Paragraph("<b>Life Cycle Assessment & Circularity Report</b>", styles["Title"]))
    story.append(Spacer(1, 0.2*inch))
    header_data = [
        [f"Material: {user_inputs['material']}", f"Process Route: {user_inputs['route']}"],
        [f"Region: {user_inputs['region']}", f"Date: {datetime.now().strftime('%Y-%m-%d %H:%M')}"]
    ]
    header_table = Table(header_data, colWidths=[3*inch, 3.5*inch])
    header_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0)
    ]))
    story.append(header_table)
    story.append(Spacer(1, 0.3*inch))
    
    # --- Calculations ---
    co2, water, energy, scrap_pct = predictions['co2'], predictions['water'], predictions['energy'], user_inputs['scrap_pct']
    ci, lcpi, recommendation, benchmarks = 0, 0, "Advanced metrics require raw data.", {}

    if not raw_data.empty:
        material_data = raw_data[raw_data['material'] == user_inputs['material']]
        if not material_data.empty:
            primary_route_data = material_data[material_data['route'] == 'Primary']
            secondary_route_data = material_data[material_data['route'] == 'Secondary']
            baselines = {
                'co2': primary_route_data['CO2_kg_per_t'].mean(),
                'energy': primary_route_data['energy_MJ_per_t'].mean()
            }
            max_values = {
                'co2': raw_data['CO2_kg_per_t'].max(),
                'energy': raw_data['energy_MJ_per_t'].max(),
                'water': raw_data['water_m3_per_t'].max()
            }
            ci = calculate_ci(scrap_pct, co2, energy, baselines)
            lcpi = calculate_lcpi(energy, co2, water, ci, max_values)
            recommendation = generate_recommendation(predictions, scrap_pct)
            benchmarks['Primary'] = {'co2': primary_route_data['CO2_kg_per_t'].mean(), 'energy': primary_route_data['energy_MJ_per_t'].mean()}
            benchmarks['Secondary'] = {'co2': secondary_route_data['CO2_kg_per_t'].mean(), 'energy': secondary_route_data['energy_MJ_per_t'].mean()}

    # --- PAGE 1: EXECUTIVE SUMMARY (with Scores) ---
    story.append(Paragraph("<b>Executive Summary</b>", styles["h2"]))
    kpi_data = [
        ['Metric', 'Predicted Value', 'Performance Score'],
        ['Global Warming (GWP)', f"{co2:.2f} kg CO₂e/t", scores['co2_score']],
        ['Energy Use', f"{energy:.2f} MJ/t", scores['energy_score']],
        ['Water Use', f"{water:.2f} m³/t", scores['water_score']],
        ['Circularity Index (CI)', f"{ci:.2f} / 100", ""],
        ['Life Cycle Perf. Index (LCPI)', f"{lcpi:.2f} / 100", ""],
    ]
    kpi_table = Table(kpi_data, colWidths=[2.5*inch, 2.5*inch, 2*inch])
    kpi_table.setStyle(TableStyle([
        ('GRID', (0,0), (-1,-1), 1, colors.black),
        ('BACKGROUND', (0,0), (-1,0), colors.darkslategray),
        ('TEXTCOLOR', (0,0), (-1,0), colors.whitesmoke),
        ('ALIGN', (0,0), (-1,-1), 'CENTER'),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
        ('BACKGROUND', (0,1), (-1,-1), colors.lightgrey),
    ]))
    story.append(kpi_table)
    story.append(Spacer(1, 0.3*inch))
    story.append(Paragraph("<b>AI-Generated Recommendation</b>", styles["h2"]))
    story.append(Paragraph(recommendation, styles["Recommendation"]))

    # --- PAGE 2: DETAILED BENCHMARKING ---
    story.append(PageBreak())
    story.append(Paragraph("<b>Detailed Analysis & Benchmarking</b>", styles["h2"]))
    bench_data = [['Metric', 'Your Scenario', 'Primary Avg.', 'Secondary Avg.'],
                  ['GWP (kg CO₂e/t)', f"{co2:.2f}", f"{benchmarks.get('Primary', {}).get('co2', 'N/A'):.2f}", f"{benchmarks.get('Secondary', {}).get('co2', 'N/A'):.2f}"],
                  ['Energy (MJ/t)', f"{energy:.2f}", f"{benchmarks.get('Primary', {}).get('energy', 'N/A'):.2f}", f"{benchmarks.get('Secondary', {}).get('energy', 'N/A'):.2f}"]]
    bench_table = Table(bench_data)
    bench_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.darkslategray),
        ('TEXTCOLOR', (0,0), (-1,0), colors.whitesmoke),
        ('GRID', (0,0), (-1,-1), 1, colors.black),
        ('ALIGN', (0,0), (-1,-1), 'CENTER'),
        ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold')
    ]))
    story.append(bench_table)

    # --- PAGE 3: SCRAP CONTENT "WHAT-IF" ANALYSIS ---
    story.append(PageBreak())
    story.append(Paragraph("<b>What-If: Scrap Content Analysis</b>", styles["h2"]))
    story.append(Paragraph(
        "The following charts simulate the environmental impact as the recycled scrap content is increased from 1% to 100%, based on your selected scenario. "
        "This helps identify the optimal level for minimizing impact.",
        styles["Justify"]
    ))
    story.append(Spacer(1, 0.3*inch))

    # Use temp folder for charts
    temp_dir = tempfile.mkdtemp()
    chart_files = []
    try:
        co2_chart_path = os.path.join(temp_dir, "co2_analysis.png")
        energy_chart_path = os.path.join(temp_dir, "energy_analysis.png")

        create_analysis_chart(analysis_data, 'co2', 'CO₂ (kg/t)', '#d9534f', co2_chart_path)
        create_analysis_chart(analysis_data, 'energy', 'Energy (MJ/t)', '#f0ad4e', energy_chart_path)

        story.append(Image(co2_chart_path, width=7*inch, height=3.5*inch))
        story.append(Image(energy_chart_path, width=7*inch, height=3.5*inch))

        doc.build(story)
    finally:
        # cleanup temp files
        shutil.rmtree(temp_dir, ignore_errors=True)

    return out_file
