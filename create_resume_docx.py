"""
Generates an ATS-optimized AI Product Manager resume for Rohan Sancheti
using data from his portfolio website. Output: AI_Product_Manager_Resume.docx
Requires: pip install python-docx
Run: python create_resume_docx.py
"""

from docx import Document
from docx.shared import Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH

# ---------- DATA FROM PORTFOLIO WEBSITE ----------
HEADER = {
    "name": "Rohan Sancheti",
    "phone": "+91 8999510367",
    "email": "sanchetirohan2802@gmail.com",
    "linkedin": "https://linkedin.com/in/rohan-sancheti-816b2920b",
    "portfolio": "https://github.com/Rohaaann",
}

SUMMARY = (
    "Results-oriented AI Product professional with 2 years of experience driving product decisions "
    "and outcomes at the intersection of AI/ML, data, and business strategy. Owns problem definition, "
    "success metrics, and roadmap prioritization for AI-powered products—translating stakeholder needs "
    "into clear product requirements and guiding cross-functional teams from concept to launch. "
    "Background: Data Analytics → Cloud Engineer (Azure, AWS) → Full-stack development → AI product (SRS to market). "
    "Portfolio demonstrates end-to-end ownership of AI initiatives and product thinking."
)

COMPETENCIES = [
    ("Product & Strategy:", "Roadmapping · PRDs · user stories · backlog prioritization · stakeholder alignment · OKRs · agile"),
    ("AI Product & Data:", "ML lifecycle · model evaluation · defining success metrics · data-driven iteration · A/B testing"),
    ("Business Impact:", "KPIs · ROI · experimentation · cross-functional leadership · decision ownership"),
    ("Technical Context:", "Azure · AWS · Python · SQL · React · Django · Power BI · Tableau · APIs"),
]

EXPERIENCE = [
    {
        "title": "Cloud Engineer / Developer · AI Product (Full lifecycle)",
        "company": "IBN Technologies",
        "location": "Pune, India",
        "dates": "March 2024 – Present",
        "bullets": [
            "Owned product and technical delivery across roles: Data Analytics intern → Cloud Engineer (Azure, AWS, Windows Server) → Full-stack development (React, Django, Python, MySQL) → AI bookkeeping product from SRS to market.",
            "Led involvement in end-to-end AI product lifecycle: requirements, compliance, security, AI/RPA, and design; aligned engineering and business stakeholders for product launch.",
            "Interacted with clients for support and deliverables; drove clarity on scope and success criteria for technical solutions.",
            "Contributed to rewriting an existing application into a modern tech stack; supported roadmap prioritization and delivery timelines.",
        ],
    },
    {
        "title": "AI Analyst Intern",
        "company": "iV serve technologies",
        "location": "Bangalore, India",
        "dates": "Aug 2023 – Dec 2023",
        "bullets": [
            "Worked on product assortment and consumer solutions, competitive and tool analysis, and business process improvement.",
            "Gathered and analyzed data for decision-making; created reports and presentations for stakeholders.",
            "Collaborated with marketing, sales, and product teams; supported data-driven product and business decisions.",
        ],
    },
]

PROJECTS = [
    {
        "title": "Fake News Detection System",
        "tags": "Python, scikit-learn, TF-IDF",
        "problem": "Misinformation spreads fast; platforms need signals to prioritize what to verify.",
        "approach": "Developed an ML model (scikit-learn, TF-IDF) to classify news as real or fake; trained on LIAR dataset with feature engineering.",
        "product_thinking": "Decision-support: confidence scores and explainable reasons for editorial or moderation workflows.",
        "outcome": "Classifier that helps prioritize content for fact-checking and review.",
    },
    {
        "title": "Fake Image Detection",
        "tags": "OpenCV, TensorFlow, Keras, CNN",
        "problem": "Detecting AI-generated or manipulated images at scale.",
        "approach": "Used OpenCV, TensorFlow/Keras and CNN-based models to detect and classify AI-generated images.",
        "product_thinking": "Triage layer for human review with interpretable cues for moderators.",
        "outcome": "Model to flag suspicious images for verification and review.",
    },
    {
        "title": "Marketing and Sales Dashboards",
        "tags": "Power BI, Tableau, Analytics",
        "problem": "Leaders need one place to see pipeline, campaigns, and ROI.",
        "approach": "Designed and deployed interactive dashboards in Power BI and Tableau for real-time marketing and sales metrics.",
        "product_thinking": "Single source of truth for leadership with clear KPIs and drill-downs.",
        "outcome": "Dashboards used for planning and campaign reviews.",
    },
    {
        "title": "Start-up Experience (E-commerce & Sports Tech)",
        "tags": "Product, E-commerce, Start-up",
        "problem": "Real-world product and operations in early-stage ventures.",
        "approach": "Part of two start-ups: TRYANDTRIES (e-commerce for footwear); OFFSIDE.IN (app for hosting Hotfut cricket tournaments).",
        "product_thinking": "Ship quickly, prioritize features, align product with business and users.",
        "outcome": "Hands-on product experience; 1st Runner-up at JITO Innovision Start-up 2.0.",
    },
]

EDUCATION = [
    ("Post Graduation Diploma in Data Science and AI (PGDDSAI)", "College of Engineering Pune (COEP)", "Pune", "2025", "8.6 CGPA"),
    ("B.Tech in Computer Science (B.Tech CSE)", "Vishwakarma University", "Pune", "2024", "8.0 CGPA"),
]

CERTIFICATIONS = [
    ("Microsoft Certified: Azure Security Technologies (AZ-500)", "Microsoft"),
    ("IBM Certified Business Analyst", "IBM"),
    ("Prompt Engineering for Generative AI", "LinkedIn / Coursera"),
    ("Oracle certifications (multiple)", "Oracle"),
    ("Advanced Linux Kernel", "Linux Foundation / Platform"),
    ("LinkedIn Learning certifications", "LinkedIn"),
]

TOOLKIT = (
    "Product: Jira, Confluence, Notion; PRDs, user stories, roadmaps  |  "
    "Data & AI: SQL, Python, scikit-learn, TensorFlow, OpenCV, model evaluation, dashboards  |  "
    "Cloud: Azure, AWS  |  BI: Power BI, Tableau, Advanced Excel"
)

# ---------- DOCUMENT BUILDING ----------
def set_run_font(run, bold=False, size_pt=11, name="Calibri"):
    run.bold = bold
    run.font.size = Pt(size_pt)
    run.font.name = name

def add_section_heading(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after = Pt(4)
    run = p.add_run(text.upper())
    set_run_font(run, bold=True, size_pt=11)
    run.font.underline = True

def add_bullet(doc, text):
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.left_indent = Pt(18)
    for run in p.runs:
        set_run_font(run, size_pt=10.5)
    return p

def add_paragraph(doc, text, space_after=6):
    p = doc.add_paragraph(text)
    p.paragraph_format.space_after = Pt(space_after)
    for run in p.runs:
        set_run_font(run, size_pt=10.5)
    return p

def main():
    doc = Document()
    style = doc.styles["Normal"]
    style.font.name = "Calibri"
    style.font.size = Pt(10.5)

    # ----- HEADER -----
    name_para = doc.add_paragraph()
    name_para.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = name_para.add_run(HEADER["name"])
    set_run_font(r, bold=True, size_pt=18)
    name_para.paragraph_format.space_after = Pt(2)

    contact = doc.add_paragraph()
    contact.alignment = WD_ALIGN_PARAGRAPH.CENTER
    contact_run = contact.add_run(
        f"{HEADER['phone']}  |  {HEADER['email']}  |  {HEADER['linkedin']}  |  {HEADER['portfolio']}"
    )
    set_run_font(contact_run, size_pt=10)
    contact.paragraph_format.space_after = Pt(12)

    # ----- PROFESSIONAL SUMMARY -----
    add_section_heading(doc, "Professional Summary")
    add_paragraph(doc, SUMMARY)

    # ----- CORE COMPETENCIES -----
    add_section_heading(doc, "Core Competencies")
    for label, value in COMPETENCIES:
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(2)
        r1 = p.add_run(label + " ")
        set_run_font(r1, bold=True, size_pt=10.5)
        r2 = p.add_run(value)
        set_run_font(r2, size_pt=10.5)

    # ----- PROFESSIONAL EXPERIENCE -----
    add_section_heading(doc, "Professional Experience")
    for job in EXPERIENCE:
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(2)
        if job != EXPERIENCE[0]:
            p.paragraph_format.space_before = Pt(6)
        r1 = p.add_run(job["title"])
        set_run_font(r1, bold=True, size_pt=10.5)
        r2 = p.add_run(f"  |  {job['company']}  |  {job['location']}  |  {job['dates']}")
        set_run_font(r2, size_pt=10.5)
        for bullet in job["bullets"]:
            add_bullet(doc, bullet)

    # ----- AI / DATA PROJECTS -----
    add_section_heading(doc, "AI / Data Projects")
    for proj in PROJECTS:
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(2)
        r1 = p.add_run(proj["title"])
        set_run_font(r1, bold=True, size_pt=10.5)
        r2 = p.add_run(f"  —  {proj['tags']}")
        set_run_font(r2, size_pt=10.5)
        add_paragraph(
            doc,
            f"{proj['problem']}  Built: {proj['approach']}  Impact: {proj['outcome']}",
            space_after=4,
        )

    # ----- EDUCATION -----
    add_section_heading(doc, "Education")
    for i, (degree, institution, location, year, grade) in enumerate(EDUCATION):
        add_paragraph(
            doc,
            f"{degree}  |  {institution}, {location}  |  {year}  |  {grade}",
            6 if i == len(EDUCATION) - 1 else 2,
        )

    # ----- CERTIFICATIONS -----
    add_section_heading(doc, "Certifications")
    for i, (name, issuer) in enumerate(CERTIFICATIONS):
        add_paragraph(doc, f"{name} ({issuer})", 4 if i < len(CERTIFICATIONS) - 1 else 6)

    # ----- TOOLKIT -----
    add_section_heading(doc, "Toolkit")
    add_paragraph(doc, TOOLKIT)

    out_path = "Rohan_Sancheti_AI_PM_Resume.docx"
    doc.save(out_path)
    print(f"Created: {out_path}")

if __name__ == "__main__":
    main()
