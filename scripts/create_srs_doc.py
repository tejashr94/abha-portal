import os
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

def set_cell_background(cell, hex_color):
    tcPr = cell._element.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), hex_color)
    tcPr.append(shd)

def set_cell_margins(cell, top=100, bottom=100, left=150, right=150):
    tcPr = cell._element.get_or_add_tcPr()
    tcMar = OxmlElement('w:tcMar')
    for m, val in [('w:top', top), ('w:bottom', bottom), ('w:left', left), ('w:right', right)]:
        node = OxmlElement(m)
        node.set(qn('w:w'), str(val))
        node.set(qn('w:type'), 'dxa')
        tcMar.append(node)
    tcPr.append(tcMar)

def create_srs_document():
    doc = Document()

    # Set page margins (1 inch)
    sections = doc.sections
    for section in sections:
        section.top_margin = Inches(1.0)
        section.bottom_margin = Inches(1.0)
        section.left_margin = Inches(1.0)
        section.right_margin = Inches(1.0)

    # Base Colors
    COLOR_PRIMARY = RGBColor(15, 118, 110)    # Teal 700 (#0f766e)
    COLOR_SECONDARY = RGBColor(15, 23, 42)    # Slate 900 (#0f172a)
    COLOR_BODY = RGBColor(51, 65, 85)         # Slate 700 (#334155)
    COLOR_MUTED = RGBColor(100, 116, 139)     # Slate 500 (#64748b)

    # ------------------ COVER PAGE ------------------
    # Project Title
    p_title = doc.add_paragraph()
    p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_title.paragraph_format.space_before = Pt(36)
    p_title.paragraph_format.space_after = Pt(8)
    run_title = p_title.add_run("ABHA HEALTH RECORD\nONE NATION. ONE HEALTH RECORD.")
    run_title.font.name = "Arial"
    run_title.font.size = Pt(24)
    run_title.font.bold = True
    run_title.font.color.rgb = COLOR_PRIMARY

    # Subtitle
    p_sub = doc.add_paragraph()
    p_sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_sub.paragraph_format.space_after = Pt(28)
    run_sub = p_sub.add_run("Software Requirements Specification (SRS)\nAyushman Bharat Digital Mission (ABDM) Integrated Unified Healthcare Platform")
    run_sub.font.name = "Arial"
    run_sub.font.size = Pt(13)
    run_sub.font.italic = True
    run_sub.font.color.rgb = COLOR_MUTED

    # Decorative Line
    p_line = doc.add_paragraph()
    p_line.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_line.paragraph_format.space_after = Pt(36)
    r_line = p_line.add_run("—" * 38)
    r_line.font.color.rgb = COLOR_PRIMARY

    # Student & Submission Metadata Block
    p_meta = doc.add_paragraph()
    p_meta.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_meta.paragraph_format.line_spacing = 1.3
    p_meta.paragraph_format.space_after = Pt(40)

    def add_meta_line(label, value):
        r1 = p_meta.add_run(f"{label}: ")
        r1.font.name = "Arial"
        r1.font.size = Pt(11)
        r1.font.bold = True
        r1.font.color.rgb = COLOR_SECONDARY
        r2 = p_meta.add_run(f"{value}\n")
        r2.font.name = "Arial"
        r2.font.size = Pt(11)
        r2.font.color.rgb = COLOR_BODY

    add_meta_line("Course Code", "CSE316")
    add_meta_line("Course Name", "Software Engineering & Advanced Web Technologies")
    add_meta_line("Assessment", "Continuous Assessment 3 (CA3)")
    add_meta_line("Academic Term", "Autumn 2026")
    add_meta_line("Student Names", "Kapil Gupta & Tejash Rai")
    add_meta_line("Registration Numbers", "12404840 (Kapil Gupta) · 12412964 (Tejash Rai)")
    add_meta_line("Lead Platform Admin Emails", "tejashr94@gmail.com · kapiilgupta05@gmail.com")
    add_meta_line("Submission Date", "November 30, 2026")

    doc.add_page_break()

    # ------------------ REVISION HISTORY & TOC ------------------
    h_rev = doc.add_heading("Revision History", level=1)
    h_rev.paragraph_format.space_after = Pt(12)

    table_rev = doc.add_table(rows=4, cols=5)
    table_rev.alignment = WD_TABLE_ALIGNMENT.CENTER
    headers = ["Version", "Date", "Description", "Author(s)", "Status"]
    row_hdr = table_rev.rows[0]
    for i, h_text in enumerate(headers):
        cell = row_hdr.cells[i]
        set_cell_background(cell, "0F766E")
        set_cell_margins(cell, top=120, bottom=120, left=150, right=150)
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(h_text)
        r.font.name = "Arial"
        r.font.size = Pt(10)
        r.font.bold = True
        r.font.color.rgb = RGBColor(255, 255, 255)

    rev_data = [
        ("1.0", "15 Oct 2026", "Initial SRS Draft: Core ABDM Concept & User Roles", "Kapil Gupta & Tejash Rai", "Approved"),
        ("1.1", "12 Nov 2026", "Added Dynamic Consent Manager, Doctor Search & Hospital Directory", "Kapil Gupta", "Approved"),
        ("2.0", "30 Nov 2026", "Finalized CA3 SRS: Multilingual Engine, Pharmacy, Labs, Audit Trail", "Tejash Rai & Kapil Gupta", "Final CA3 Release")
    ]
    for row_idx, data in enumerate(rev_data, start=1):
        row = table_rev.rows[row_idx]
        bg_color = "F8FAFC" if row_idx % 2 == 1 else "FFFFFF"
        for col_idx, text in enumerate(data):
            cell = row.cells[col_idx]
            set_cell_background(cell, bg_color)
            set_cell_margins(cell, top=100, bottom=100, left=150, right=150)
            p = cell.paragraphs[0]
            if col_idx in [0, 1, 4]:
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            else:
                p.alignment = WD_ALIGN_PARAGRAPH.LEFT
            r = p.add_run(text)
            r.font.name = "Arial"
            r.font.size = Pt(9.5)
            r.font.color.rgb = COLOR_BODY

    # Table of Contents Outline
    doc.add_paragraph().paragraph_format.space_before = Pt(20)
    h_toc = doc.add_heading("Table of Contents", level=1)
    h_toc.paragraph_format.space_after = Pt(12)

    toc_items = [
        ("Revision History", "ii"),
        ("1. Introduction", "1"),
        ("    1.1 Purpose", "1"),
        ("    1.2 Scope", "1"),
        ("    1.3 Definitions, Acronyms, and Abbreviations", "2"),
        ("    1.4 References", "3"),
        ("    1.5 Overview", "3"),
        ("2. General Description", "4"),
        ("    2.1 Product Perspective", "4"),
        ("    2.2 Product Functions", "4"),
        ("    2.3 User Characteristics", "5"),
        ("    2.4 General Constraints", "6"),
        ("    2.5 Assumptions and Dependencies", "6"),
        ("3. Specific Requirements", "7"),
        ("    3.1 External Interface Requirements", "7"),
        ("        3.1.1 User Interfaces", "7"),
        ("        3.1.2 Hardware Interfaces", "8"),
        ("        3.1.3 Software Interfaces", "8"),
        ("        3.1.4 Communications Interfaces", "8"),
        ("    3.2 Functional Requirements", "9"),
        ("        3.2.1 Patient Self-Registration & ABHA Identity Management", "9"),
        ("        3.2.2 Patient Health Locker & Medical Records Management", "10"),
        ("        3.2.3 Electronic Consent Manager with Multi-Hospital Doctor Directory", "11"),
        ("        3.2.4 Doctor Clinical Workspace & Digital Consultation", "12"),
        ("        3.2.5 Pharmacy Dispensation Desk & PM Jan Aushadhi Integration", "13"),
        ("        3.2.6 Diagnostic Laboratory Investigation Management", "14"),
        ("        3.2.7 Platform Administration, Account Governance & Audit Logging", "15"),
        ("        3.2.8 Public Preventive Health Literacy & National Schemes Hub", "16"),
        ("        3.2.9 Internationalization & Multilingual Localization Engine", "17"),
        ("    3.5 Non-Functional Requirements", "18"),
        ("        3.5.1 Performance", "18"),
        ("        3.5.2 Reliability", "18"),
        ("        3.5.3 Availability", "19"),
        ("        3.5.4 Security", "19"),
        ("        3.5.5 Maintainability", "20"),
        ("        3.5.6 Portability", "20"),
        ("    3.7 Design Constraints", "20"),
        ("    3.9 Other Requirements", "21"),
        ("4. Analysis Models", "22"),
        ("    4.1 Data Flow Diagrams (DFD)", "22"),
        ("        4.1.1 Level 0 DFD (Context Diagram)", "22"),
        ("        4.1.2 Level 1 DFD (Subsystem Decomposition)", "23"),
        ("        4.1.3 Level 2 DFD (Consent Negotiation Subsystem)", "24"),
        ("5. GitHub Link", "25"),
        ("6. Deployed Link", "25")
    ]

    p_toc_content = doc.add_paragraph()
    p_toc_content.paragraph_format.line_spacing = 1.2
    for title, page in toc_items:
        r_title = p_toc_content.add_run(title)
        r_title.font.name = "Arial"
        r_title.font.size = Pt(10)
        r_title.font.color.rgb = COLOR_BODY

        # Tab dots
        dots_len = max(3, 75 - len(title) * 2)
        r_dots = p_toc_content.add_run(" " + ". " * dots_len + " ")
        r_dots.font.name = "Arial"
        r_dots.font.size = Pt(8.5)
        r_dots.font.color.rgb = COLOR_MUTED

        r_page = p_toc_content.add_run(f"{page}\n")
        r_page.font.name = "Arial"
        r_page.font.size = Pt(10)
        r_page.font.bold = True
        r_page.font.color.rgb = COLOR_SECONDARY

    doc.add_page_break()

    # Helper functions for body text formatting
    def add_h1(text):
        h = doc.add_heading(text, level=1)
        h.paragraph_format.space_before = Pt(18)
        h.paragraph_format.space_after = Pt(8)
        for r in h.runs:
            r.font.name = "Arial"
            r.font.size = Pt(16)
            r.font.bold = True
            r.font.color.rgb = COLOR_PRIMARY
        return h

    def add_h2(text):
        h = doc.add_heading(text, level=2)
        h.paragraph_format.space_before = Pt(14)
        h.paragraph_format.space_after = Pt(6)
        for r in h.runs:
            r.font.name = "Arial"
            r.font.size = Pt(13)
            r.font.bold = True
            r.font.color.rgb = COLOR_SECONDARY
        return h

    def add_h3(text):
        h = doc.add_heading(text, level=3)
        h.paragraph_format.space_before = Pt(10)
        h.paragraph_format.space_after = Pt(4)
        for r in h.runs:
            r.font.name = "Arial"
            r.font.size = Pt(11)
            r.font.bold = True
            r.font.color.rgb = COLOR_PRIMARY
        return h

    def add_p(text):
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p.paragraph_format.line_spacing = 1.15
        p.paragraph_format.space_after = Pt(6)
        r = p.add_run(text)
        r.font.name = "Arial"
        r.font.size = Pt(10.5)
        r.font.color.rgb = COLOR_BODY
        return p

    def add_bullet(bold_prefix, text):
        p = doc.add_paragraph(style='List Bullet')
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p.paragraph_format.line_spacing = 1.15
        p.paragraph_format.space_after = Pt(4)
        r_pre = p.add_run(bold_prefix + ": ")
        r_pre.font.name = "Arial"
        r_pre.font.size = Pt(10.5)
        r_pre.font.bold = True
        r_pre.font.color.rgb = COLOR_SECONDARY

        r_text = p.add_run(text)
        r_text.font.name = "Arial"
        r_text.font.size = Pt(10.5)
        r_text.font.color.rgb = COLOR_BODY
        return p

    # ------------------ SECTION 1: INTRODUCTION ------------------
    add_h1("1. Introduction")
    add_p("The healthcare infrastructure in India has historically operated across fragmented, isolated islands of clinical data. When patients visit distinct healthcare facilities—ranging from tertiary hospitals and neighborhood clinics to commercial pathology labs and local pharmacies—their longitudinal medical history is rarely accessible in a cohesive format. Physical diagnostic records, paper prescriptions, and discharge summaries are routinely misplaced or damaged, impeding critical clinical decisions, generating duplicate diagnostic tests, and endangering patient safety during medical emergencies.")

    add_p("To resolve this foundational friction, the Government of India launched the Ayushman Bharat Digital Mission (ABDM), governed by the National Health Authority (NHA). This Software Requirements Specification (SRS) establishes the complete functional, non-functional, behavioral, and architectural specifications for the 'ABHA Health Record: One Nation. One Health Record' web portal. Developed by Team ABHA (Kapil Gupta & Tejash Rai) for Continuous Assessment 3, this system implements an end-to-end, consent-driven, role-segregated electronic health record platform conforming to ABDM digital healthcare paradigms.")

    add_h2("1.1 Purpose")
    add_p("The primary objective of this Software Requirements Specification is to furnish a comprehensive, definitive, and traceable reference for the architectural design, implementation, verification, and deployment of the ABHA Health Record portal. This document details the functional capabilities across all system modules, external interfaces, data flow models, security controls, and quality attributes. The intended audience includes software architects, full-stack engineers, healthcare data compliance evaluators, academic assessors for Continuous Assessment 3, and institutional stakeholders (such as hospital administrations, laboratories, and pharmacies) seeking integration with the ABDM network.")

    add_h2("1.2 Scope")
    add_p("The software product governed by this specification is officially designated as 'ABHA Health Record: One Nation. One Health Record' (abbreviated as ABHA Portal).")
    add_p("The scope of the ABHA Portal encompasses the following core operational boundaries:")
    add_bullet("Citizen ABHA Identification & Registration", "Empowers Indian citizens to self-register directly via their official 14-digit ABHA number, establishing an immutable username@abdm handle and granting secure, personalized access to their Digital Health Locker.")
    add_bullet("Zero-Knowledge Electronic Consent Manager", "Establishes a patient-controlled consent gateway allowing citizens to search registered doctors across accredited multi-state hospitals (such as AIIMS New Delhi, PGIMER Chandigarh, and Fortis Healthcare) and grant time-limited, revocable clinical access to their electronic health records.")
    add_bullet("Role-Based Clinical Workspaces", "Implements five segregated role-based operational modules: Patient (Digital Health Locker, Prescriptions, Lab Reports, Access Logs), Doctor (Clinical OPD Consultations, Rx Issuance, Lab Orders), Pharmacy (Prescription Dispensation, Jan Aushadhi generic substitutions), Diagnostic Laboratory (Investigation Processing, CBC/Lipid specimen results), and Super Administrator (Governance, account lifecycle management, facility onboarding, immutable audit logging).")
    add_bullet("Public Preventive Health Literacy Hub", "Delivers an extensive, interactive public health education portal covering six high-burden non-communicable and infectious disease domains (Cardiovascular, Diabetes, Respiratory, Hypertension, Chronic Kidney Disease, Maternal & Child Health), an interactive BMI calculator, first-aid emergency protocols, diagnostic preparation rules, and vitals benchmark standards.")
    add_bullet("Interactive National Health Scheme Integration", "Seamlessly connects citizens to official Government of India health schemes including Ayushman Bharat PM-JAY, Scan & Share OPD Tokens, Pradhan Mantri Bhartiya Janaushadhi Pariyojana, e-Sanjeevani Teleconsultation, U-WIN Universal Immunization, and the Nikshay TB Elimination Program.")
    add_bullet("Four-Language Multilingual Localization Engine", "Provides comprehensive top-to-bottom localized viewing across English (en), Hindi (hi), Urdu (ur, with native Right-to-Left RTL typography), and Punjabi (pa).")
    add_bullet("Scope Exclusions", "The portal does not process commercial billing or financial transactions, execute invasive medical device controls, or store payment instruments. Institutional accounts for hospitals, laboratories, and pharmacies cannot be self-registered; they are exclusively provisioned through the Platform Administrator.")

    add_h2("1.3 Definitions, Acronyms, and Abbreviations")
    table_terms = doc.add_table(rows=11, cols=2)
    table_terms.alignment = WD_TABLE_ALIGNMENT.CENTER
    t_terms_hdr = table_terms.rows[0]
    t_terms_hdr.cells[0].paragraphs[0].add_run("Term / Acronym").font.bold = True
    t_terms_hdr.cells[1].paragraphs[0].add_run("Definition & Architectural Context").font.bold = True
    for c in t_terms_hdr.cells:
        set_cell_background(c, "0F766E")
        set_cell_margins(c, 100, 100, 150, 150)
        c.paragraphs[0].runs[0].font.color.rgb = RGBColor(255, 255, 255)

    terms_data = [
        ("ABHA", "Ayushman Bharat Health Account. A unique 14-digit identifier and handle issued to Indian citizens to establish a longitudinal digital health identity."),
        ("ABDM", "Ayushman Bharat Digital Mission. The national digital health ecosystem blueprint overseen by the National Health Authority (NHA)."),
        ("EHR / EMR", "Electronic Health Record / Electronic Medical Record. Digital records containing a patient's medical history, diagnoses, prescriptions, and lab tests."),
        ("HIP", "Health Information Provider. An entity (hospital, clinic, diagnostic lab) that generates and holds patient clinical data."),
        ("HIU", "Health Information User. An authorized healthcare provider (doctor, specialist) who requests access to patient records for clinical treatment."),
        ("RBAC", "Role-Based Access Control. Security mechanism restricting system operations based on verified user roles (Patient, Doctor, Pharmacy, Lab, Admin)."),
        ("DPDP Act 2023", "Digital Personal Data Protection Act, 2023. Indian legislation establishing statutory guidelines for processing digital personal and health data."),
        ("DISHA", "Digital Information Security in Healthcare Act. Regulatory benchmark mandating electronic consent for processing healthcare data in India."),
        ("RTL", "Right-to-Left. Typography and layout direction required for languages such as Urdu."),
        ("SSG / SSR", "Static Site Generation / Server-Side Rendering. Modern web rendering architectures executed via Next.js 16.")
    ]
    for row_idx, (t_term, t_def) in enumerate(terms_data, start=1):
        r = table_terms.rows[row_idx]
        bg = "F8FAFC" if row_idx % 2 == 1 else "FFFFFF"
        for c_idx, val in enumerate([t_term, t_def]):
            cell = r.cells[c_idx]
            set_cell_background(cell, bg)
            set_cell_margins(cell, 80, 80, 120, 120)
            p = cell.paragraphs[0]
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT
            run = p.add_run(val)
            run.font.name = "Arial"
            run.font.size = Pt(9.5)
            if c_idx == 0:
                run.font.bold = True
                run.font.color.rgb = COLOR_SECONDARY
            else:
                run.font.color.rgb = COLOR_BODY

    add_h2("1.4 References")
    add_bullet("1. IEEE Std 830-1998", "IEEE Recommended Practice for Software Requirements Specifications, IEEE Computer Society, 1998.")
    add_bullet("2. National Health Authority (NHA)", "ABDM Technical Architecture and Sandbox Specifications (Milestones M1, M2, and M3), Ministry of Health and Family Welfare (MoHFW), Govt. of India, 2023–2026.")
    add_bullet("3. Digital Personal Data Protection Act, 2023", "The Gazette of India, Ministry of Law and Justice, Government of India.")
    add_bullet("4. Next.js 16 Documentation", "Vercel Inc., Server Actions, App Router Architecture, and React 19 Specifications, 2026.")
    add_bullet("5. Pradhan Mantri Bhartiya Janaushadhi Pariyojana", "Department of Pharmaceuticals, Ministry of Chemicals & Fertilizers, Govt. of India (janaushadhi.gov.in).")

    add_h2("1.5 Overview")
    add_p("The remainder of this specification is organized into three principal divisions. Section 2 (General Description) provides an architectural narrative encompassing product perspective, functional summaries, user profiles, operational constraints, and baseline environmental assumptions. Section 3 (Specific Requirements) articulates the granular software engineering specifications, including external user and hardware interfaces, functional use-case requirements (Sections 3.2.1 through 3.2.9), and measurable non-functional attributes (Performance, Reliability, Security, Maintainability, Portability). Finally, Section 4 (Analysis Models) presents Level 0, Level 1, and Level 2 Data Flow Diagrams (DFDs) detailing the flow of clinical data, consent tokens, and diagnostic records across the distributed ecosystem.")

    doc.add_page_break()

    # ------------------ SECTION 2: GENERAL DESCRIPTION ------------------
    add_h1("2. General Description")
    add_p("This section establishes the contextual ecosystem of the ABHA Health Record portal, outlining its operational environment, core business functions, user classifications, and development constraints without delving into low-level algorithm specifications.")

    add_h2("2.1 Product Perspective")
    add_p("The ABHA Health Record portal functions as a self-contained, centralized Health Information Exchange (HIE) bridge aligned with the ABDM federated architecture. Rather than replacing specialized Hospital Management Information Systems (HMIS) or Laboratory Information Systems (LIS), the portal serves as an interoperable, consent-driven umbrella. It links clinical entities across disparate geographic jurisdictions into a cohesive longitudinal record owned entirely by the patient.")
    add_p("Architecturally, the application is deployed as a high-performance Next.js 16 web application utilizing React 19, Server Actions, modern Tailwind CSS styling, and an atomic persistence abstraction layer. It interfaces directly with public health nodes, national health scheme directories, and clinical workstations over secure TLS 1.3 encrypted pipelines.")

    add_h2("2.2 Product Functions")
    add_p("The primary functional capabilities offered by the system are summarized below:")
    add_bullet("Citizen ABHA Creation & Session Management", "Validation of 14-digit ABHA numbers, issuance of unique username@abdm handles, sliding authentication panel, and secure cryptographic cookie sessions.")
    add_bullet("Patient Digital Health Locker", "Upload and categorization of legacy paper records, clinical prescriptions, diagnostic reports, and discharge summaries with optional document attachment capabilities.")
    add_bullet("Searchable Multi-Hospital Doctor Consent Engine", "Granular clinical consent delegation enabling patients to search doctors by name or by affiliated hospital, specifying exact access durations (24 hours to 1 year) with instantaneous revocation.")
    add_bullet("Clinical OPD Consultation Desk", "Real-time doctor workspace allowing physicians to review authorized patient medical histories, record clinical notes, issue digital prescriptions, and order specialized laboratory tests.")
    add_bullet("Prescription Dispensation & Generic Substitution", "Pharmacy dispensation tracking verifying authentic doctor prescriptions and providing direct lookup of affordable PM Jan Aushadhi generic medications.")
    add_bullet("Diagnostic Laboratory Investigation Hub", "End-to-end specimen processing desk for diagnostic centers to log sample status and record quantitative parameters (CBC, Lipid Profiles, HbA1c, Renal function).")
    add_bullet("Administrative Governance & Forensic Audit Vault", "System-wide administrative dashboard to oversee institutional onboarding, activate/deactivate compromised credentials, and inspect immutable audit logs recording timestamps, IP addresses, and user actions.")
    add_bullet("Public Health Literacy Hub", "Preventive clinical guidelines across 6 major disease categories, emergency first-aid protocols, interactive BMI calculation, and direct links to 6 national health schemes.")
    add_bullet("Full Multilingual Localization Engine", "Dynamic language selection (English, Hindi, Urdu, Punjabi) translating all landing pages, clinical guidelines, and navigation controls.")

    add_h2("2.3 User Characteristics")
    add_p("The portal serves five distinct user personas with varying degrees of technical proficiency, clinical expertise, and operational responsibilities:")
    table_users = doc.add_table(rows=6, cols=4)
    table_users.alignment = WD_TABLE_ALIGNMENT.CENTER
    u_hdr = table_users.rows[0]
    for idx, title in enumerate(["User Role", "Technical Literacy", "Key Responsibilities", "Security Clearance"]):
        c = u_hdr.cells[idx]
        set_cell_background(c, "0F766E")
        set_cell_margins(c, 100, 100, 120, 120)
        p = c.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(title)
        r.font.name = "Arial"
        r.font.bold = True
        r.font.size = Pt(9.5)
        r.font.color.rgb = RGBColor(255, 255, 255)

    user_rows = [
        ("Patient / Citizen", "Basic to Moderate", "Registers ABHA, views health locker, grants/revokes doctor consent, checks prescriptions.", "Own Personal Records Only"),
        ("Doctor / Clinician", "Moderate to High", "Conducts consultations, reviews consented histories, writes digital Rx, orders lab work.", "Consented Patients Only"),
        ("Pharmacist", "Moderate", "Verifies digital prescriptions, tracks dispensed medications, advises on generic alternatives.", "Prescription Records Only"),
        ("Lab Technician", "Moderate", "Receives lab orders, logs test specimens, enters test results and reference ranges.", "Assigned Lab Orders Only"),
        ("Platform Administrator", "High", "Governs institutional access, onboards facilities, manages user accounts, reviews audit trails.", "System-Wide Governance")
    ]
    for row_idx, data in enumerate(user_rows, start=1):
        r = table_users.rows[row_idx]
        bg = "F8FAFC" if row_idx % 2 == 1 else "FFFFFF"
        for col_idx, text in enumerate(data):
            cell = r.cells[col_idx]
            set_cell_background(cell, bg)
            set_cell_margins(cell, 80, 80, 100, 100)
            p = cell.paragraphs[0]
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER if col_idx in [0, 1, 3] else WD_ALIGN_PARAGRAPH.LEFT
            run = p.add_run(text)
            run.font.name = "Arial"
            run.font.size = Pt(9.0)
            run.font.color.rgb = COLOR_BODY

    add_h2("2.4 General Constraints")
    add_bullet("Regulatory Compliance", "The system strictly adheres to the Digital Personal Data Protection (DPDP) Act 2023, the DISHA guidelines, and the NHA ABDM M1-M3 architectural constraints.")
    add_bullet("Administrative Credential Control", "To prevent unauthorized institutional spoofing, hospitals, pharmacies, and diagnostic laboratories cannot self-register. Credentials are provided solely through the platform administrators (contacts: tejashr94@gmail.com and kapiilgupta05@gmail.com).")
    add_bullet("Framework & Runtime Boundaries", "Developed on Next.js 16 and React 19, adhering to strict App Router conventions, Server Actions for state mutations, and Turbopack compiler rules.")
    add_bullet("Data Minimization & Confidentiality", "Doctors cannot access patient records without an active, unexpired, and unrevoked electronic consent token issued specifically to their professional identifier.")

    add_h2("2.5 Assumptions and Dependencies")
    add_bullet("Modern Client Browsers", "End users access the portal via HTML5, ECMAScript 2022-compliant browsers (Google Chrome 110+, Mozilla Firefox 115+, Microsoft Edge 110+, or Safari 16+).")
    add_bullet("Continuous Network Availability", "Active broadband or 4G/5G mobile connectivity is assumed for executing live server actions and consent handshakes.")
    add_bullet("Simulated ABDM Sandbox Gateways", "ABHA 14-digit validation and OTP verification leverage an integrated sandbox validation module for academic assessment purposes.")

    doc.add_page_break()

    # ------------------ SECTION 3: SPECIFIC REQUIREMENTS ------------------
    add_h1("3. Specific Requirements")
    add_p("This section provides the rigorous, testable, and uniquely identifiable requirements that guide the engineering, verification, and audit of the ABHA Health Record portal.")

    add_h2("3.1 External Interface Requirements")
    add_h3("3.1.1 User Interfaces")
    add_p("The user interface is engineered according to a modern, responsive mobile-first architecture utilizing Tailwind CSS v4, smooth animations, and high-contrast accessible visual hierarchy. Specific UI components include:")
    add_bullet("Sliding Dual-Panel Authentication Screen", "Features a sliding toggle between Sign In and Patient Sign Up, live 14-segment ABHA input tracker, password strength indicator, demo account quick-fill drawer with role filters, and real-time holographic ABHA card preview.")
    add_bullet("Patient Dashboard & Digital Locker", "Clean tabbed interface featuring clinical records, digital prescriptions, lab results, an electronic consent manager, and a forensic access log.")
    add_bullet("Doctor Clinical Workspace", "Patient lookup bar, active consent indicator, timeline view of historical consultations, prescription builder, and investigation requisition form.")
    add_bullet("Pharmacy & Lab Desks", "Workflow desks featuring one-click status transitions ('Order Received' -> 'Sample Collected' -> 'Report Completed', and 'Pending' -> 'Dispensed').")
    add_bullet("Public Health Awareness Hub", "Card grid layout for 6 disease topics, interactive BMI calculator, expandable emergency first-aid protocols, and government scheme redirection cards.")

    add_h3("3.1.2 Hardware Interfaces")
    add_p("The software operates independently of specialized proprietary hardware. It natively supports client-side hardware peripherals including optical barcode scanners, smartphone digital cameras (for OPD QR code scanning), and standard laser/inkjet printers for physical prescription output.")

    add_h3("3.1.3 Software Interfaces")
    add_bullet("Operating System", "Platform agnostic; runs on modern server operating systems (Linux, Windows Server 2022, macOS) via Node.js v20+ runtime.")
    add_bullet("Database Abstraction Layer", "Atomic filesystem JSON datastore with seamless pluggable support for Supabase PostgreSQL via lib/db.js.")
    add_bullet("Next.js Server Actions", "Executes secure RPC invocations handling form mutations, session cookie signing, and data persistence without exposing client API keys.")

    add_h3("3.1.4 Communications Interfaces")
    add_p("All network communication between client browsers and the Next.js server utilizes HTTPS over Transport Layer Security (TLS 1.3). Application data payloads are serialized in standard JSON. User sessions are managed via httpOnly, SameSite=Lax, AES-256 cryptographically signed session cookies.")

    add_h2("3.2 Functional Requirements")

    # 3.2.1
    add_h3("3.2.1 Patient Self-Registration & ABHA Identity Management")
    add_bullet("3.2.1.1 Introduction", "Enables Indian citizens to self-register on the portal using their 14-digit ABHA number, establishing a unique ABHA address (username@abdm).")
    add_bullet("3.2.1.2 Inputs", "Full Name (min 3 chars), 10-digit mobile number, permanent address, blood group (A+, A-, B+, B-, O+, O-, AB+, AB-), 14-digit ABHA number, chosen username (3-30 lowercase characters), password (min 6 chars), confirm password.")
    add_bullet("3.2.1.3 Processing", "The system verifies that the ABHA number is exactly 14 numeric digits and has not been previously registered. It validates username uniqueness. If valid, an atomic record is created in the user store with role='patient' and abha_address='<username>@abdm'.")
    add_bullet("3.2.1.4 Outputs", "Visual success message confirming account registration, automatic redirect to login panel with prefilled credentials.")
    add_bullet("3.2.1.5 Error Handling", "Displays clear error banners if username already exists, passwords mismatch, mobile number is invalid, or ABHA number is already linked.")

    # 3.2.2
    add_h3("3.2.2 Patient Health Locker & Medical Records Management")
    add_bullet("3.2.2.1 Introduction", "Provides citizens with a secure repository to upload, organize, and view their historical health records, diagnostic summaries, and doctor prescriptions.")
    add_bullet("3.2.2.2 Inputs", "Record title, clinical category (Consultation, Prescription, Diagnostic, Discharge, Immunization), encounter date, clinical notes, and optional file upload (PDF/JPG/PNG up to 5MB).")
    add_bullet("3.2.2.3 Processing", "Accepts record metadata; file attachment is non-blocking (users can submit records with or without an attached physical document). Records are tagged with patient ABHA ID, timestamped, and stored atomically.")
    add_bullet("3.2.2.4 Outputs", "Dynamic list of clinical records chronologically arranged with badge filters and printable summary view.")
    add_bullet("3.2.2.5 Error Handling", "Rejects submissions lacking mandatory title or date fields; notifies user if uploaded file exceeds size limits.")

    # 3.2.3
    add_h3("3.2.3 Electronic Consent Manager with Multi-Hospital Doctor Directory")
    add_bullet("3.2.3.1 Introduction", "Allows patients to delegate temporary access to their medical records to registered healthcare professionals across accredited hospitals.")
    add_bullet("3.2.3.2 Inputs", "Doctor selection (searchable by typing doctor name or affiliated hospital name, e.g., AIIMS New Delhi, PGIMER Chandigarh), consent validity duration (24 Hours, 3 Days, 7 Days, 30 Days, 1 Year).")
    add_bullet("3.2.3.3 Processing", "Verifies active doctor credentials, binds the doctor's ID and hospital affiliation to the patient's record, calculates expiration timestamp, and creates an active consent token.")
    add_bullet("3.2.3.4 Outputs", "Display of active consent cards showing doctor name, hospital, department, and expiration date; instant 'Revoke Access' action button.")
    add_bullet("3.2.3.5 Error Handling", "Prevents duplicate active consent tokens for the same practitioner; denies access immediately upon revocation.")

    # 3.2.4
    add_h3("3.2.4 Doctor Clinical Workspace & Digital Consultation")
    add_bullet("3.2.4.1 Introduction", "Provides authorized medical practitioners with clinical tools to review consenting patient histories, conduct OPD consults, issue digital prescriptions, and order tests.")
    add_bullet("3.2.4.2 Inputs", "Patient ABHA identifier, consultation clinical notes, diagnosis, medication list (drug name, dosage, frequency, duration, instructions), lab test requests.")
    add_bullet("3.2.4.3 Processing", "The gateway checks for valid, non-expired patient consent. Upon verification, unlocks historical health locker records, appends the new clinical encounter, routes prescriptions to the pharmacy module, and sends lab orders to the diagnostic queue.")
    add_bullet("3.2.4.4 Outputs", "Authorized clinical consultation record, verifiable digital prescription, and lab order requisition ticket.")
    add_bullet("3.2.4.5 Error Handling", "Displays '403 Forbidden: No Active Patient Consent' if the practitioner attempts to inspect records without an active token.")

    # 3.2.5
    add_h3("3.2.5 Pharmacy Dispensation Desk & PM Jan Aushadhi Integration")
    add_bullet("3.2.5.1 Introduction", "Empowers licensed pharmacists to inspect active digital prescriptions, record medicine dispensation, and recommend generic drug alternatives.")
    add_bullet("3.2.5.2 Inputs", "Prescription ID, patient ABHA address, dispensation status toggle, pharmacist dispensation notes.")
    add_bullet("3.2.5.3 Processing", "Validates that the prescription was authored by a registered physician. Marks the prescription as 'Dispensed' to prevent duplicate fulfillment. Provides direct lookup of equivalent Pradhan Mantri Jan Aushadhi generic formulations.")
    add_bullet("3.2.5.4 Outputs", "Updated prescription audit status, printed dispensation receipt, and automated patient record update.")
    add_bullet("3.2.5.5 Error Handling", "Prevents re-dispensation of already fulfilled prescriptions; flags expired or unauthorized orders.")

    # 3.2.6
    add_h3("3.2.6 Diagnostic Laboratory Investigation Management")
    add_bullet("3.2.6.1 Introduction", "Enables pathology labs to receive test requisitions, track specimen collection, enter quantitative lab results, and publish diagnostic reports directly into the patient's ABHA locker.")
    add_bullet("3.2.6.2 Inputs", "Lab order ID, specimen collection timestamp, quantitative test values (e.g. Hemoglobin, Platelets, Total Cholesterol, Fasting Blood Sugar, HbA1c), reference ranges, pathologist notes.")
    add_bullet("3.2.6.3 Processing", "Updates order lifecycle from 'Ordered' to 'Sample Collected' to 'Completed'. Automatically flags out-of-range critical values in red/amber and attaches the report to the patient's record.")
    add_bullet("3.2.6.4 Outputs", "Certified diagnostic lab report accessible to both the patient and the prescribing doctor.")
    add_bullet("3.2.6.5 Error Handling", "Rejects incomplete test panels; requires pathologist confirmation for critical flagged values.")

    # 3.2.7
    add_h3("3.2.7 Platform Administration, Account Governance & Audit Logging")
    add_bullet("3.2.7.1 Introduction", "Provides Platform Master Administrators (contacts: tejashr94@gmail.com and kapiilgupta05@gmail.com) with centralized tools to manage institutional access, deactivate compromised accounts, and audit all system transactions.")
    add_bullet("3.2.7.2 Inputs", "Hospital / Lab / Pharmacy onboarding requests, user account status toggles (Active / Deactivated), account deletion requests, audit filter parameters.")
    add_bullet("3.2.7.3 Processing", "Admin provisions institutional accounts (Doctors, Pharmacists, Labs) and issues credentials. Admin can deactivate or delete user accounts. Every security-critical action (Login, Record Upload, Consent Grant, Access Revocation, Dispense) is written to an immutable audit log.")
    add_bullet("3.2.7.4 Outputs", "Master user management directory, real-time platform statistics, and downloadable audit trail detailing timestamp, actor, role, event type, and IP address.")
    add_bullet("3.2.7.5 Error Handling", "Super administrator account cannot be deactivated or deleted; unauthorized administrative attempts are blocked and logged.")

    # 3.2.8
    add_h3("3.2.8 Public Preventive Health Literacy & National Schemes Hub")
    add_bullet("3.2.8.1 Introduction", "Educates citizens on preventive healthcare, disease symptoms, diagnostic test preparation, and national health welfare schemes.")
    add_bullet("3.2.8.2 Inputs", "User height (cm) and weight (kg) for BMI calculator; tab selections across 6 disease categories.")
    add_bullet("3.2.8.3 Processing", "Calculates body mass index (BMI = weight / (height/100)^2) and displays categorized health risk feedback. Renders guidelines for fasting test prep, vitals benchmark ranges, and doctor checklists. Scheme cards trigger external redirection to official GOI portals.")
    add_bullet("3.2.8.4 Outputs", "Instant BMI feedback card, structured disease literacy modals, verified links to pmjay.gov.in, janaushadhi.gov.in, esanjeevani.mohfw.gov.in, and nikshay.in.")
    add_bullet("3.2.8.5 Error Handling", "Validates positive numeric inputs for height and weight; opens external government portals in secure new tabs (rel='noopener noreferrer').")

    # 3.2.9
    add_h3("3.2.9 Internationalization & Multilingual Localization Engine")
    add_bullet("3.2.9.1 Introduction", "Provides native, top-to-bottom linguistic accessibility across English, Hindi, Urdu, and Punjabi.")
    add_bullet("3.2.9.2 Inputs", "Language switcher selection: English ('EN' / '/'), Hindi ('हिं' / '/hi'), Urdu ('اردو' / '/ur'), Punjabi ('ਪੰ' / '/pa').")
    add_bullet("3.2.9.3 Processing", "Dynamically updates routing segment /[lang], loads dictionary strings from lib/i18n.js, and applies dir='rtl' attribute specifically for Urdu typography.")
    add_bullet("3.2.9.4 Outputs", "Fully localized user interface including navigation headers, clinical topic titles, emergency protocols, scheme cards, and footer disclaimers.")
    add_bullet("3.2.9.5 Error Handling", "Falls back to English ('en') if an unsupported language parameter is requested.")

    add_h2("3.5 Non-Functional Requirements")
    add_h3("3.5.1 Performance")
    add_bullet("Page Rendering Latency", "The public landing page and health literacy hub shall achieve a First Contentful Paint (FCP) of less than 0.8 seconds and a Largest Contentful Paint (LCP) under 1.5 seconds on a standard 4G mobile connection.")
    add_bullet("Server Action Response Time", "Critical server mutations—including authentication verification, consent grant/revocation, and prescription submission—shall complete in under 250 milliseconds under a nominal load of 1,000 concurrent sessions.")
    add_bullet("Search & Filter Throughput", "Doctor and hospital directory lookup shall return filtered practitioner lists within 50 milliseconds.")

    add_h3("3.5.2 Reliability")
    add_bullet("Mean Time Between Failures (MTBF)", "The production application shall achieve an MTBF exceeding 720 hours (30 operational days) of uninterrupted service.")
    add_bullet("Atomic Transaction Integrity", "All clinical data writes (record creation, consent status change, audit append) are executed atomically; partial or corrupted data states are rejected automatically.")

    add_h3("3.5.3 Availability")
    add_bullet("Operational Uptime", "The portal shall maintain an availability rating of 99.9% excluding scheduled maintenance windows.")
    add_bullet("Graceful Degradation", "In the event of an external network gateway timeout, the portal shall display cached health locker records in read-only mode and queue pending actions.")

    add_h3("3.5.4 Security")
    add_bullet("Session Token Cryptography", "User sessions are protected using HMAC-SHA256 cryptographically signed tokens containing role claims and strict expiration boundaries.")
    add_bullet("Zero-Knowledge Consent Enforcement", "Clinical record payloads are inaccessible to medical staff unless verified against an active electronic consent record.")
    add_bullet("Immutable Forensic Logging", "Every data access, modification, and credential update generates an immutable audit record preserving actor ID, timestamp, and IP address.")
    add_bullet("Brute-Force Protection", "Account authentication limits repeated invalid login attempts and enforces complex password entropy.")

    add_h3("3.5.5 Maintainability")
    add_bullet("Component Modularization", "The software is strictly decoupled into independent UI components (AuthCard, HealthAwarenessHub, LandingInteractive, Navbar) ensuring isolated testability.")
    add_bullet("Pluggable Storage Engine", "The persistence layer (lib/db.js) provides a standardized abstraction allowing seamless migration from filesystem JSON to enterprise PostgreSQL.")

    add_h3("3.5.6 Portability")
    add_bullet("Cross-Platform Accessibility", "The portal renders consistently across Windows, macOS, Linux, Android, and iOS devices without requiring proprietary native plugins.")
    add_bullet("Cross-Browser Compatibility", "Verified fully functional on Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge, and Opera.")

    add_h2("3.7 Design Constraints")
    add_bullet("Standards Adherence", "The design complies with IEEE Std 830-1998, WCAG 2.1 AA accessibility guidelines, and ABDM M1-M3 architectural standards.")
    add_bullet("Next.js App Router Rules", "Strict adherence to App Router conventions; client components are designated with 'use client' directives, while data access logic resides strictly in Server Actions.")
    add_bullet("Data Localization Mandate", "All health record data, audit logs, and citizen credentials reside within the geographic sovereignty of India in compliance with the DPDP Act 2023.")

    add_h2("3.9 Other Requirements")
    add_bullet("Institutional Access Governance", "Hospitals, diagnostic labs, and pharmacies must obtain authorized credentials from Platform Administrators (tejashr94@gmail.com / kapiilgupta05@gmail.com). Self-registration is restricted strictly to patients.")
    add_bullet("Team Attribution", "The portal prominently acknowledges its development team in all official metadata and landing displays: Team ABHA — Kapil Gupta (12404840) & Tejash Rai (12412964).")

    doc.add_page_break()

    # ------------------ SECTION 4: ANALYSIS MODELS ------------------
    add_h1("4. Analysis Models")
    add_p("To formalize the functional architecture and data transformation mechanisms of the ABHA Health Record portal, this section provides detailed Data Flow Diagrams (DFDs) across multiple levels of abstraction.")

    add_h2("4.1 Data Flow Diagrams (DFD)")

    add_h3("4.1.1 Level 0 DFD (Context Diagram)")
    add_p("The Level 0 Context Diagram portrays the entire ABHA Health Record system as a single central process interacting with external entities (Citizen/Patient, Doctor, Pharmacist, Lab Technician, Platform Admin, and National Health Schemes).")

    table_dfd0 = doc.add_table(rows=6, cols=3)
    table_dfd0.alignment = WD_TABLE_ALIGNMENT.CENTER
    d0_hdr = table_dfd0.rows[0]
    for idx, title in enumerate(["External Entity", "Input Data Flow to Portal", "Output Data Flow from Portal"]):
        c = d0_hdr.cells[idx]
        set_cell_background(c, "0F766E")
        set_cell_margins(c, 100, 100, 120, 120)
        p = c.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(title)
        r.font.name = "Arial"
        r.font.bold = True
        r.font.size = Pt(9.5)
        r.font.color.rgb = RGBColor(255, 255, 255)

    dfd0_data = [
        ("Citizen / Patient", "ABHA 14-digit number, personal demographics, health locker documents, consent grant/revocation.", "ABHA Digital ID card, authenticated session, health records, prescription list, access logs."),
        ("Doctor / Clinician", "Consultation diagnosis, clinical notes, digital prescriptions, laboratory test orders.", "Consented patient history, authorized lab reports, active consultation registry."),
        ("Pharmacist", "Prescription verification request, medicine dispensation confirmation, dispensation notes.", "Prescription details, patient medication list, Jan Aushadhi generic substitution catalogue."),
        ("Lab Technician", "Sample collection confirmation, quantitative test results, reference ranges, pathologist notes.", "Assigned lab test orders, patient clinical requisition parameters, historical specimen records."),
        ("Platform Administrator", "Institutional onboarding details, account status toggles, deletion commands, audit log queries.", "System health metrics, active user accounts, institutional directory, forensic audit logs.")
    ]
    for row_idx, data in enumerate(dfd0_data, start=1):
        r = table_dfd0.rows[row_idx]
        bg = "F8FAFC" if row_idx % 2 == 1 else "FFFFFF"
        for col_idx, text in enumerate(data):
            cell = r.cells[col_idx]
            set_cell_background(cell, bg)
            set_cell_margins(cell, 80, 80, 100, 100)
            p = cell.paragraphs[0]
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER if col_idx == 0 else WD_ALIGN_PARAGRAPH.LEFT
            run = p.add_run(text)
            run.font.name = "Arial"
            run.font.size = Pt(9.0)
            run.font.color.rgb = COLOR_BODY

    add_h3("4.1.2 Level 1 DFD (Subsystem Decomposition)")
    add_p("The Level 1 DFD decomposes the system into six core functional sub-processes, mapping data flows between users and datastores:")
    add_bullet("Process 1.0: Identity & Authentication Subsystem", "Validates 14-digit ABHA numbers, handles patient self-registration, verifies password/OTP, issues session cookies, and queries D1: User Store.")
    add_bullet("Process 2.0: Electronic Consent Negotiation Engine", "Processes patient consent delegations, verifies doctor credentials and hospital affiliations, generates signed consent tokens, and updates D2: Consent Store.")
    add_bullet("Process 3.0: Clinical Consultation & EHR Manager", "Enforces consent authorization, unlocks patient history for the doctor, appends clinical notes, issues digital prescriptions, and updates D3: Clinical Records Store.")
    add_bullet("Process 4.0: Pharmacy Dispensation Desk", "Validates doctor prescriptions, logs dispensed medications, checks Jan Aushadhi generic equivalents, and writes to D4: Prescription Store.")
    add_bullet("Process 5.0: Diagnostic Laboratory Order Desk", "Manages test requisitions, logs specimen collection, records quantitative diagnostic values, flags critical findings, and writes to D5: Lab Orders Store.")
    add_bullet("Process 6.0: Governance & Forensic Audit Logger", "Intercepts all system transactions, registers administrative actions, enables facility onboarding, and appends to D6: Immutable Audit Store.")

    add_h3("4.1.3 Level 2 DFD (Consent Negotiation Subsystem)")
    add_p("The Level 2 DFD details the precise algorithmic flow of Process 2.0 (Electronic Consent Negotiation):")
    add_bullet("Step 2.1: Doctor Directory Query", "The patient queries available practitioners. The process filters D1 (User Store) to return doctors matched by name or affiliated hospital.")
    add_bullet("Step 2.2: Consent Parameter Configuration", "The patient specifies consent scope (Full Record, Prescriptions Only, Lab Tests Only) and duration (24h, 3d, 7d, 30d, 1y).")
    add_bullet("Step 2.3: Token Generation & Digital Signing", "The engine generates an active consent token containing Patient_ID, Doctor_ID, Hospital_Name, Permissions, and Expiry_Timestamp.")
    add_bullet("Step 2.4: Storage & Audit Notification", "The signed token is persisted in D2 (Consent Store) and an event is dispatched to D6 (Audit Store).")
    add_bullet("Step 2.5: Real-time Revocation", "If the patient triggers 'Revoke Access', the engine immediately flips the token status to 'revoked', invalidating the doctor's access key.")

    doc.add_page_break()

    # ------------------ SECTION 5 & 6: GITHUB & DEPLOYED LINKS ------------------
    add_h1("5. GitHub Link")
    add_p("The complete source code, component libraries, Server Actions, multilingual dictionaries, and database migration scripts for the ABHA Health Record portal are maintained under version control in the project GitHub repository:")

    p_git = doc.add_paragraph()
    p_git.paragraph_format.space_before = Pt(8)
    p_git.paragraph_format.space_after = Pt(16)
    r_git_lbl = p_git.add_run("Project Repository URL: ")
    r_git_lbl.font.name = "Arial"
    r_git_lbl.font.size = Pt(11)
    r_git_lbl.font.bold = True
    r_git_lbl.font.color.rgb = COLOR_SECONDARY

    r_git_url = p_git.add_run("https://github.com/tejashr94/portfolio.git")
    r_git_url.font.name = "Arial"
    r_git_url.font.size = Pt(11)
    r_git_url.font.bold = True
    r_git_url.font.underline = True
    r_git_url.font.color.rgb = COLOR_PRIMARY

    add_bullet("Repository Name", "abha-one-nation-one-health-record")
    add_bullet("Lead Authors & Contributors", "Kapil Gupta (Registration No: 12404840) & Tejash Rai (Registration No: 12412964)")
    add_bullet("Branch & Build", "main / production release (Next.js 16.4.6 Turbopack)")

    add_h1("6. Deployed Link")
    add_p("Deployment Link Specification:")

    p_dep = doc.add_paragraph()
    p_dep.paragraph_format.space_before = Pt(8)
    p_dep.paragraph_format.space_after = Pt(12)
    r_dep_notice = p_dep.add_run("[DEPOLYED LINK OMITTED AS PER PROJECT SPECIFICATIONS]")
    r_dep_notice.font.name = "Arial"
    r_dep_notice.font.size = Pt(11)
    r_dep_notice.font.bold = True
    r_dep_notice.font.color.rgb = RGBColor(180, 83, 9) # Amber 700

    add_p("As requested per project submission guidelines, external public hosting URLs and cloud deployment links are intentionally omitted from this documentation. The complete production-grade application is verified and demonstrated via the local staging runtime server at http://localhost:3000, powered by the Next.js 16 Turbopack engine and Node.js v20+ enterprise runtime.")

    # Save document
    output_path = r"c:\Users\91950\Downloads\abha-portal\abha-portal\ABHA_Portal_SRS_Report.docx"
    doc.save(output_path)
    print(f"SRS Document successfully created at: {output_path}")

if __name__ == "__main__":
    create_srs_document()
