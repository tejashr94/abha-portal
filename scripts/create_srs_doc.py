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

    # Standard Margins (1.0 inch on all sides)
    for section in doc.sections:
        section.top_margin = Inches(1.0)
        section.bottom_margin = Inches(1.0)
        section.left_margin = Inches(1.0)
        section.right_margin = Inches(1.0)

    # All text, headings, and labels must be strictly black
    COLOR_BLACK = RGBColor(0, 0, 0)
    COLOR_DOTS = RGBColor(120, 120, 120)

    # ------------------ COVER PAGE ------------------
    p_proj = doc.add_paragraph()
    p_proj.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_proj.paragraph_format.space_before = Pt(45)
    p_proj.paragraph_format.space_after = Pt(8)
    r_proj = p_proj.add_run("ONE NATION ONE HEALTH RECORD\nABHA INTEGRATED PLATFORM")
    r_proj.font.name = "Arial"
    r_proj.font.size = Pt(22)
    r_proj.font.bold = True
    r_proj.font.color.rgb = COLOR_BLACK

    p_doc_type = doc.add_paragraph()
    p_doc_type.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_doc_type.paragraph_format.space_after = Pt(20)
    r_doc_type = p_doc_type.add_run("Software Requirements Specification")
    r_doc_type.font.name = "Arial"
    r_doc_type.font.size = Pt(14)
    r_doc_type.font.bold = True
    r_doc_type.font.color.rgb = COLOR_BLACK

    # Decorative Line
    p_div = doc.add_paragraph()
    p_div.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_div.paragraph_format.space_after = Pt(32)
    r_div = p_div.add_run("—" * 38)
    r_div.font.color.rgb = COLOR_BLACK

    # Metadata Block
    p_meta = doc.add_paragraph()
    p_meta.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_meta.paragraph_format.line_spacing = 1.35
    p_meta.paragraph_format.space_after = Pt(45)

    def add_meta(label, value):
        r1 = p_meta.add_run(f"{label}: ")
        r1.font.name = "Arial"
        r1.font.size = Pt(11)
        r1.font.bold = True
        r1.font.color.rgb = COLOR_BLACK
        r2 = p_meta.add_run(f"{value}\n")
        r2.font.name = "Arial"
        r2.font.size = Pt(11)
        r2.font.color.rgb = COLOR_BLACK

    add_meta("Course Code", "INT252")
    add_meta("Course Name", "WEB APP DEVELOPMENT WITH REACTJS")
    add_meta("Project Name", "One Nation One Health Record – ABHA Integrated Platform")
    add_meta("Student Names", "Kapil Gupta & Tejash Rai")
    add_meta("Student Registration Numbers", "12404840 (Kapil Gupta)  ·  12412964 (Tejash Rai)")
    add_meta("Prepared for", "Continuous Assessment 3")
    add_meta("Academic Session", "Autumn 2026")
    add_meta("Platform Administrators", "kapiilgupta05@gmail.com  ·  tejashr94@gmail.com")
    add_meta("Submission Date", "November 30, 2026")

    doc.add_page_break()

    # ------------------ REVISION HISTORY ------------------
    h_rev = doc.add_heading("Revision History", level=1)
    h_rev.paragraph_format.space_before = Pt(12)
    h_rev.paragraph_format.space_after = Pt(10)
    for r in h_rev.runs:
        r.font.name = "Arial"
        r.font.size = Pt(16)
        r.font.bold = True
        r.font.color.rgb = COLOR_BLACK

    table_rev = doc.add_table(rows=4, cols=5)
    table_rev.alignment = WD_TABLE_ALIGNMENT.CENTER
    headers = ["Version", "Date", "Description", "Author(s)", "Status"]
    row_hdr = table_rev.rows[0]
    for i, h_text in enumerate(headers):
        cell = row_hdr.cells[i]
        set_cell_background(cell, "E2E8F0")
        set_cell_margins(cell, top=120, bottom=120, left=150, right=150)
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(h_text)
        r.font.name = "Arial"
        r.font.size = Pt(10)
        r.font.bold = True
        r.font.color.rgb = COLOR_BLACK

    rev_data = [
        ("1.0", "15 Oct 2026", "Initial requirements definition, user role matrix, and ABDM architecture baseline.", "Kapil Gupta & Tejash Rai", "Reviewed"),
        ("1.1", "12 Nov 2026", "Added dynamic doctor directory, consent manager, and clinical consultation flow.", "Kapil Gupta", "Approved"),
        ("2.0", "30 Nov 2026", "Full CA3 release: INT252 React 19 App Router, Supabase PostgreSQL, password auth, password change in profile, cyber consent button, and live Vercel deployment.", "Tejash Rai & Kapil Gupta", "Final CA3")
    ]
    for row_idx, data in enumerate(rev_data, start=1):
        row = table_rev.rows[row_idx]
        bg_color = "F8FAFC" if row_idx % 2 == 1 else "FFFFFF"
        for col_idx, text in enumerate(data):
            cell = row.cells[col_idx]
            set_cell_background(cell, bg_color)
            set_cell_margins(cell, top=100, bottom=100, left=140, right=140)
            p = cell.paragraphs[0]
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER if col_idx in [0, 1, 4] else WD_ALIGN_PARAGRAPH.LEFT
            r = p.add_run(text)
            r.font.name = "Arial"
            r.font.size = Pt(9.5)
            r.font.color.rgb = COLOR_BLACK

    # ------------------ TABLE OF CONTENTS ------------------
    doc.add_paragraph().paragraph_format.space_before = Pt(20)
    h_toc = doc.add_heading("Table of Contents", level=1)
    h_toc.paragraph_format.space_after = Pt(12)
    for r in h_toc.runs:
        r.font.name = "Arial"
        r.font.size = Pt(16)
        r.font.bold = True
        r.font.color.rgb = COLOR_BLACK

    toc_items = [
        ("Revision History", "ii"),
        ("1. Introduction", "1"),
        ("    1.1 Purpose", "1"),
        ("    1.2 Scope", "1"),
        ("    1.3 Definitions, Acronyms, and Abbreviations", "2"),
        ("    1.4 References", "2"),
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
        ("        3.2.1 Citizen ABHA Registration & Identity Management", "9"),
        ("        3.2.2 Password-Based Authentication & Profile Management", "10"),
        ("        3.2.3 Patient Health Locker & Clinical Document Storage", "11"),
        ("        3.2.4 Electronic Consent Manager & Doctor Directory", "12"),
        ("        3.2.5 Doctor Clinical Workspace & Digital Consultation", "13"),
        ("        3.2.6 Pharmacy Dispensation Desk & Generic Medicine Lookup", "14"),
        ("        3.2.7 Diagnostic Laboratory Investigation Management", "15"),
        ("        3.2.8 Administrative Governance, Staff Provisioning & Audit Log", "16"),
        ("        3.2.9 Preventive Health Literacy Hub & National Schemes", "17"),
        ("        3.2.10 Four-Language Localization Engine (EN, HI, UR, PA)", "18"),
        ("    3.5 Non-Functional Requirements", "19"),
        ("        3.5.1 Performance", "19"),
        ("        3.5.2 Reliability", "19"),
        ("        3.5.3 Availability", "20"),
        ("        3.5.4 Security", "20"),
        ("        3.5.5 Maintainability", "21"),
        ("        3.5.6 Portability", "21"),
        ("    3.7 Design Constraints", "22"),
        ("    3.9 Other Requirements", "22"),
        ("4. Analysis Models", "23"),
        ("    4.1 Data Flow Diagrams (DFD)", "23"),
        ("        4.1.1 Level 0 DFD (Context Diagram)", "23"),
        ("        4.1.2 Level 1 DFD (Subsystem Decomposition)", "24"),
        ("        4.1.3 Level 2 DFD (Electronic Consent Flow)", "25"),
        ("5. Github link", "26"),
        ("6. DEPLOYED LINK", "26")
    ]

    p_toc_content = doc.add_paragraph()
    p_toc_content.paragraph_format.line_spacing = 1.18
    for title, page in toc_items:
        r_title = p_toc_content.add_run(title)
        r_title.font.name = "Arial"
        r_title.font.size = Pt(10)
        r_title.font.color.rgb = COLOR_BLACK

        dots_len = max(3, 72 - len(title) * 2)
        r_dots = p_toc_content.add_run(" " + ". " * dots_len + " ")
        r_dots.font.name = "Arial"
        r_dots.font.size = Pt(8.5)
        r_dots.font.color.rgb = COLOR_DOTS

        r_page = p_toc_content.add_run(f"{page}\n")
        r_page.font.name = "Arial"
        r_page.font.size = Pt(10)
        r_page.font.bold = True
        r_page.font.color.rgb = COLOR_BLACK

    doc.add_page_break()

    # Formatting helpers (Strictly black for all headings, subheadings, and bold text)
    def add_h1(text):
        h = doc.add_heading(text, level=1)
        h.paragraph_format.space_before = Pt(18)
        h.paragraph_format.space_after = Pt(8)
        for r in h.runs:
            r.font.name = "Arial"
            r.font.size = Pt(15)
            r.font.bold = True
            r.font.color.rgb = COLOR_BLACK
        return h

    def add_h2(text):
        h = doc.add_heading(text, level=2)
        h.paragraph_format.space_before = Pt(14)
        h.paragraph_format.space_after = Pt(6)
        for r in h.runs:
            r.font.name = "Arial"
            r.font.size = Pt(12.5)
            r.font.bold = True
            r.font.color.rgb = COLOR_BLACK
        return h

    def add_h3(text):
        h = doc.add_heading(text, level=3)
        h.paragraph_format.space_before = Pt(10)
        h.paragraph_format.space_after = Pt(4)
        for r in h.runs:
            r.font.name = "Arial"
            r.font.size = Pt(11)
            r.font.bold = True
            r.font.color.rgb = COLOR_BLACK
        return h

    def add_p(text):
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p.paragraph_format.line_spacing = 1.15
        p.paragraph_format.space_after = Pt(6)
        r = p.add_run(text)
        r.font.name = "Arial"
        r.font.size = Pt(10.5)
        r.font.color.rgb = COLOR_BLACK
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
        r_pre.font.color.rgb = COLOR_BLACK

        r_text = p.add_run(text)
        r_text.font.name = "Arial"
        r_text.font.size = Pt(10.5)
        r_text.font.color.rgb = COLOR_BLACK
        return p

    # ------------------ SECTION 1: INTRODUCTION ------------------
    add_h1("1. Introduction")
    add_p("The introduction to the Software Requirement Specification (SRS) document provides a comprehensive overview of the complete SRS for the 'One Nation One Health Record – ABHA Integrated Platform'. This document contains all the necessary architectural, functional, and behavioral specifications required by software engineers and evaluators to understand, verify, and assess the system developed for INT252: Web App Development with ReactJS.")

    add_p("Historically, patient health records across India have been maintained in isolated physical files, prescription slips, and independent local clinic databases. When individuals move between healthcare providers or travel across state borders, their clinical history becomes inaccessible. Patients are forced to carry folders of diagnostic printouts, which are frequently misplaced, damaged, or incomplete. This fragmentation results in redundant and expensive medical testing, increased risks of medication errors, and critical delays during emergencies.")

    add_p("To resolve these challenges, the Government of India launched the Ayushman Bharat Digital Mission (ABDM) through the National Health Authority (NHA). The initiative establishes a unified digital health backbone where every citizen possesses an Ayushman Bharat Health Account (ABHA). This SRS document specifies the implementation of that vision, engineered by Kapil Gupta (12404840) and Tejash Rai (12412964) as our Continuous Assessment 3 project for INT252, using modern React 19, Next.js 16 (App Router), Tailwind CSS v4, and Supabase PostgreSQL.")

    add_h2("1.1 Purpose")
    add_p("The purpose of this Software Requirements Specification is to establish a rigorous, clear, and unambiguous definition of the software capabilities, external interfaces, data flow models, and quality attributes for the ABHA Integrated Platform. The intended audience includes course instructors and academic evaluators for INT252: Web App Development with ReactJS, software developers, technical reviewers, and healthcare systems integrators evaluating modern React and Next.js web application architectures.")

    add_h2("1.2 Scope")
    add_p("The software product specified by this document is titled 'One Nation One Health Record – ABHA Integrated Platform' (abbreviated as ABHA Portal).")
    add_p("The system accomplishes the following key objectives and functional capabilities:")
    add_bullet("National Digital Health Identification", "Enables Indian citizens to self-register their digital health account using their official 14-digit ABHA number (e.g. 91-9876-5432-1098), establishing a permanent username@abdm handle.")
    add_bullet("Secure Password-Based Authentication", "Provides robust password authentication for all roles. Patients define their password during signup; healthcare professionals (doctors, pharmacists, laboratory technicians) receive credentials provisioned by platform administrators. All users can change their password directly in their profile section.")
    add_bullet("Patient Personal Health Locker", "Delivers an accessible digital repository where citizens can view clinical consultation summaries, doctor prescriptions, and laboratory reports, with optional file attachment uploads (PDF, JPEG, PNG up to 5MB).")
    add_bullet("Electronic Consent Manager", "Empowers patients to search accredited doctors across registered hospitals (e.g., AIIMS New Delhi, PGIMER Chandigarh) and grant time-bounded clinical access (from 24 hours to 1 year) using a high-tech cyber consent button, with instant revocation capability.")
    add_bullet("Dedicated Role-Based Workspaces", "Implements five distinct consoles: Patient Health Locker, Doctor Clinical Console (consultation notes, digital prescriptions, lab orders), Pharmacy Dispensation Desk (prescription fulfillment and generic medicine lookup), Diagnostic Laboratory Hub (specimen collection and quantitative report publishing), and Administrator Console (facility management, staff provisioning, and audit logs).")
    add_bullet("Preventive Health Hub & National Schemes", "Provides disease education across six clinical domains, an interactive BMI calculator with risk classification, emergency first-aid protocols, and direct integration with government health schemes (PM-JAY, Jan Aushadhi, e-Sanjeevani, U-WIN).")
    add_bullet("Four-Language Localization Engine", "Supports complete localized user interface switching across English (en), Hindi (hi), Urdu (ur, with native Right-to-Left RTL typography), and Punjabi (pa).")
    add_bullet("Explicit Scope Exclusions", "The system does not process commercial billing, payment gateway transactions, or insurance claim reimbursements. Institutional accounts cannot self-register to prevent fraudulent healthcare impersonation.")

    add_h2("1.3 Definitions, Acronyms, and Abbreviations")
    table_terms = doc.add_table(rows=11, cols=2)
    table_terms.alignment = WD_TABLE_ALIGNMENT.CENTER
    t_terms_hdr = table_terms.rows[0]
    t_terms_hdr.cells[0].paragraphs[0].add_run("Term / Acronym").font.bold = True
    t_terms_hdr.cells[1].paragraphs[0].add_run("Definition & Architectural Context").font.bold = True
    for c in t_terms_hdr.cells:
        set_cell_background(c, "E2E8F0")
        set_cell_margins(c, 100, 100, 140, 140)
        c.paragraphs[0].runs[0].font.color.rgb = COLOR_BLACK

    terms_data = [
        ("ABHA", "Ayushman Bharat Health Account. A unique 14-digit identifier and username@abdm handle that serves as a citizen's lifelong digital health identifier in India."),
        ("ABDM", "Ayushman Bharat Digital Mission. The national digital healthcare framework governed by the National Health Authority (NHA), MoHFW."),
        ("React 19", "The latest major release of the React library featuring React Server Components, Server Actions, useActionState, and improved concurrent rendering."),
        ("EHR / EMR", "Electronic Health Record / Electronic Medical Record. Digital health records consisting of clinical consultation notes, prescriptions, and lab investigations."),
        ("HIP", "Health Information Provider. A healthcare entity (hospital, diagnostic lab, clinic) that produces clinical documentation."),
        ("HIU", "Health Information User. A clinical entity (e.g., consulting physician) requesting access to a patient's historical records with consent."),
        ("RBAC", "Role-Based Access Control. Authorization mechanism restricting system operations based on assigned user roles (patient, doctor, pharmacy, lab, admin)."),
        ("DPDP Act 2023", "Digital Personal Data Protection Act, 2023. Indian legislation establishing legal standards for storing and processing personal and health data."),
        ("DISHA", "Digital Information Security in Healthcare Act. Benchmark regulations mandating patient consent before accessing medical records."),
        ("Supabase", "Cloud database platform built on PostgreSQL providing row-level security, high-performance indexing, and database connection pooling.")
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
            run.font.color.rgb = COLOR_BLACK
            if c_idx == 0:
                run.font.bold = True

    add_h2("1.4 References")
    add_bullet("1. IEEE Std 830-1998", "IEEE Recommended Practice for Software Requirements Specifications, IEEE Computer Society.")
    add_bullet("2. National Health Authority (NHA)", "ABDM Technical Architecture and Milestone Specifications (M1, M2, M3), Ministry of Health & Family Welfare, Govt. of India.")
    add_bullet("3. React 19 & Next.js 16 Documentation", "React Core Team & Vercel Inc., Server Components, Server Actions, and Modern Web Application Patterns.")
    add_bullet("4. Digital Personal Data Protection Act, 2023", "Ministry of Law and Justice, Government of India (The Gazette of India).")
    add_bullet("5. Supabase Documentation", "Supabase Inc. (supabase.com/docs), PostgreSQL database configuration, Service Role authentication, and PostgREST API.")

    add_h2("1.5 Overview")
    add_p("The remainder of this specification is organized into three major sections. Section 2 (General Description) describes the operational context, product functions, user profiles, constraints, and environmental assumptions. Section 3 (Specific Requirements) articulates the precise engineering specifications, including external user and hardware interfaces, functional use-case requirements (Sections 3.2.1 through 3.2.10), and measurable non-functional attributes (Performance, Reliability, Security, Maintainability, Portability). Section 4 (Analysis Models) presents Level 0, Level 1, and Level 2 Data Flow Diagrams (DFDs) detailing the flow of clinical data, consent tokens, and medical files. Sections 5 and 6 present the official project GitHub repository and deployed Vercel application links.")

    doc.add_page_break()

    # ------------------ SECTION 2: GENERAL DESCRIPTION ------------------
    add_h1("2. General Description")
    add_p("This section describes the general factors that influence the product and its requirements. It establishes the operational context without stating low-level technical specifications.")

    add_h2("2.1 Product Perspective")
    add_p("The ABHA Integrated Platform operates as an overarching, patient-centric Health Information Exchange (HIE) bridge aligned with the ABDM federated architecture. Rather than replacing existing Hospital Management Information Systems (HMIS) or Laboratory Information Systems (LIS), it links disparate healthcare entities into a unified longitudinal record owned entirely by the citizen.")
    add_p("As part of the INT252 curriculum, the application is engineered using modern React 19 and Next.js 16 App Router architecture. It operates directly within standard desktop and mobile web browsers without requiring native client plugins. The backend utilizes Next.js Server Actions connecting to a cloud Supabase PostgreSQL database with connection pooling, automated indexing, and strict schema validation.")

    add_h2("2.2 Product Functions")
    add_p("The primary functional capabilities offered by the system are summarized below:")
    add_bullet("Universal ABHA Identity & Registration", "Citizens self-register with their 14-digit ABHA number, select an @abdm username, and set their personal password.")
    add_bullet("Password Authentication & Profile Management", "Role-aware login using ABHA ID, username, or email with a password. Every user can change their password directly inside their profile, updating the database in real time.")
    add_bullet("Patient Health Locker", "Citizens view past consultations, doctor prescriptions, and laboratory reports, and upload digital attachments (PDF, JPEG, PNG) of previous health encounters.")
    add_bullet("Electronic Consent Delegation", "Patients search a multi-hospital directory of doctors (e.g. Dr. Ananya Sharma at AIIMS New Delhi) and grant temporary access (24 hours to 1 year) using a high-tech cyber consent button, with instant revocation capability.")
    add_bullet("Doctor Clinical Workspace", "Physicians search consented patients, review medical histories, record clinical findings, author digital prescriptions, and requisition laboratory tests.")
    add_bullet("Pharmacy Fulfillment & Generic Medicine Lookup", "Pharmacists review digital prescriptions, update fulfillment status to 'Dispensed', and find affordable generic alternatives through PM Bhartiya Janaushadhi data.")
    add_bullet("Diagnostic Laboratory Desk", "Pathology centers log specimen collection, enter quantitative test results (CBC, Fasting Blood Sugar, Lipid Profile), and issue certified reports directly to the patient's locker.")
    add_bullet("Admin Governance & Audit Trail", "Platform administrators onboard institutions, manage user access states, and review an immutable security audit log of every system transaction.")
    add_bullet("Public Health Education & National Schemes", "Educational material across six disease categories, an interactive BMI calculator, first-aid steps, and one-click access to official portals (PM-JAY, e-Sanjeevani, U-WIN).")
    add_bullet("Four-Language Localization", "Full interface translation into English, Hindi, Urdu (with native Right-to-Left RTL typography), and Punjabi.")

    add_h2("2.3 User Characteristics")
    add_p("The application accommodates five different user groups, each with specific technical familiarity and operational needs:")
    table_users = doc.add_table(rows=6, cols=4)
    table_users.alignment = WD_TABLE_ALIGNMENT.CENTER
    u_hdr = table_users.rows[0]
    for idx, title in enumerate(["User Role", "Technical Familiarity", "Core Responsibilities", "Access Boundary"]):
        c = u_hdr.cells[idx]
        set_cell_background(c, "E2E8F0")
        set_cell_margins(c, 100, 100, 120, 120)
        p = c.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(title)
        r.font.name = "Arial"
        r.font.bold = True
        r.font.size = Pt(9.5)
        r.font.color.rgb = COLOR_BLACK

    user_rows = [
        ("Patient / Citizen", "Basic to Average", "Registers ABHA, views health locker, manages doctor consent, changes password.", "Personal Records Only"),
        ("Doctor / Clinician", "Average to High", "Conducts consultations, examines consented histories, writes prescriptions, orders tests.", "Consented Patients Only"),
        ("Pharmacist", "Average", "Verifies digital prescriptions, marks medicines as dispensed, reviews generic alternatives.", "Prescription Queue Only"),
        ("Lab Technician", "Average", "Reviews test requisitions, logs sample collection, records test readings and reports.", "Assigned Lab Tests Only"),
        ("Platform Administrator", "High", "Onboards hospitals/labs/pharmacies, manages credentials, reviews system audit logs.", "System-Wide Governance")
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
            run.font.color.rgb = COLOR_BLACK

    add_h2("2.4 General Constraints")
    add_bullet("Regulatory Conformance", "The system strictly adheres to the Digital Personal Data Protection (DPDP) Act 2023, DISHA healthcare data rules, and NHA ABDM M1-M3 guidelines.")
    add_bullet("Institutional Access Governance", "To prevent unauthorized institutional spoofing, hospitals, pharmacies, and diagnostic laboratories cannot self-register. Credentials are provided solely through the platform administrators (contacts: tejashr94@gmail.com and kapiilgupta05@gmail.com).")
    add_bullet("Framework & Runtime Standards", "Developed strictly with React 19 and Next.js 16 (App Router) using pure JavaScript (JSX). Data mutations occur exclusively via Server Actions.")
    add_bullet("Privacy & Consent Enforcement", "Doctors cannot open or view a patient's medical records without an active, unexpired, and unrevoked electronic consent token granted specifically to them.")

    add_h2("2.5 Assumptions and Dependencies")
    add_bullet("Client Browsers", "End users access the portal using modern standards-compliant web browsers (Google Chrome 110+, Mozilla Firefox 115+, Microsoft Edge 110+, or Safari 16+) with JavaScript enabled.")
    add_bullet("Network Connectivity", "Users require a reliable internet connection (broadband or 4G/5G mobile data) to communicate with the Next.js server and Supabase database.")
    add_bullet("Supabase Service Availability", "The application relies on Supabase PostgreSQL cloud infrastructure for data storage and row-level security enforcement.")

    doc.add_page_break()

    # ------------------ SECTION 3: SPECIFIC REQUIREMENTS ------------------
    add_h1("3. Specific Requirements")
    add_p("This section contains the detailed technical requirements governing the software implementation, user interfaces, functional workflows, and quality attributes of the platform.")

    add_h2("3.1 External Interface Requirements")
    add_h3("3.1.1 User Interfaces")
    add_p("The user interface is designed using Tailwind CSS v4 following responsive mobile-first guidelines. It features clear typography, accessible contrast levels, and interactive visual feedback:")
    add_bullet("Dual-Panel Authentication Screen", "Features a side-by-side layout: the left panel displays a dynamic showcase ABHA card (featuring Tejash Rai, blood group O+, ABHA ID 91-9876-5432-1098), while the right panel provides the Sign In form and Patient Registration form with a 14-digit live ABHA input tracker.")
    add_bullet("Patient Dashboard", "Tabbed layout containing medical records, active prescriptions, lab investigations, consent manager, and account profile settings.")
    add_bullet("Cyber High-Tech Consent Button", "The consent grant button features a stylized cyber aesthetic with neon borders, corner targeting brackets, an animated status beacon, and a hover light sweep effect.")
    add_bullet("Doctor Consultation Console", "Equipped with patient ABHA search, active consent badge, clinical timeline, and interactive prescription authoring form.")
    add_bullet("Pharmacy & Lab Queues", "Clean data tables with instant action buttons ('Dispense Medicine', 'Record Lab Result') and badge-based status filters.")
    add_bullet("Health Awareness Hub", "Card grid layout for six medical categories, an interactive BMI calculator with instant health classification, emergency first-aid protocols, and government scheme cards.")

    add_h3("3.1.2 Hardware Interfaces")
    add_p("The application requires no specialized proprietary hardware. It supports standard personal computers, laptops, tablets, and smartphones. It interfaces with standard peripherals such as optical document scanners, smartphone cameras for QR-code scanning, and desktop printers for generating physical copies of digital prescriptions.")

    add_h3("3.1.3 Software Interfaces")
    add_bullet("Operating System", "Platform agnostic; runs on server environments running Node.js v20+ (Linux Ubuntu 22.04 LTS, Windows Server 2022, macOS).")
    add_bullet("Database Engine", "Supabase PostgreSQL via @supabase/supabase-js, utilizing connection pooling and the Service Role key for secure server-side CRUD operations.")
    add_bullet("Hosting & Deployment", "Configured for deployment on Vercel cloud infrastructure with edge routing and automatic HTTPS certificate provisioning.")

    add_h3("3.1.4 Communications Interfaces")
    add_p("All client-to-server traffic is transmitted over HTTPS using Transport Layer Security (TLS 1.3). Application data payloads are exchanged in standard JSON format. User sessions are secured using encrypted, httpOnly, SameSite=Lax session cookies with an 8-hour expiration lifecycle.")

    add_h2("3.2 Functional Requirements")

    # 3.2.1
    add_h3("3.2.1 Citizen ABHA Registration & Identity Management")
    add_bullet("3.2.1.1 Introduction", "Enables Indian citizens to create their digital health account by linking their 14-digit ABHA number and securing an ABHA address (@abdm).")
    add_bullet("3.2.1.2 Inputs", "Full Name (min 3 characters), 10-digit mobile number, permanent address, blood group (A+, A-, B+, B-, O+, O-, AB+, AB-), 14-digit ABHA number, chosen username, password (min 6 characters), and password confirmation.")
    add_bullet("3.2.1.3 Processing", "The server validates that the ABHA number contains exactly 14 digits and is not already registered. It checks username uniqueness. Upon validation, it inserts a new record into the users table with role='patient' and abha_address='<username>@abdm'. If any optional database column is temporarily unmapped, an automatic schema fallback gracefully completes the user creation.")
    add_bullet("3.2.1.4 Outputs", "New account record created in Supabase database, cryptographic session cookie set, and automatic redirect to the citizen dashboard.")
    add_bullet("3.2.1.5 Error Handling", "Displays clear error alerts if the username is taken, passwords do not match, the mobile number is invalid, or the ABHA number is already registered.")

    # 3.2.2
    add_h3("3.2.2 Password-Based Authentication & Profile Management")
    add_bullet("3.2.2.1 Introduction", "Provides secure, password-based authentication across all user roles, eliminating demo OTPs, and allows users to change their password directly from their profile.")
    add_bullet("3.2.2.2 Inputs", "Login: identifier (ABHA number, username, or email) and password. Password change: current password, new password (min 6 characters), and new password confirmation.")
    add_bullet("3.2.2.3 Processing", "For login, the server queries the users table, verifies that the account is active, and matches the submitted password against the stored password (default '123456' for provisioned staff and admin). For password change, the server verifies the current password and writes the new password to the database.")
    add_bullet("3.2.2.4 Outputs", "Authenticated session cookie upon login; green success alert upon password update.")
    add_bullet("3.2.2.5 Error Handling", "Returns distinct error messages for incorrect passwords, deactivated accounts, and mismatched password confirmations.")

    # 3.2.3
    add_h3("3.2.3 Patient Health Locker & Clinical Document Storage")
    add_bullet("3.2.3.1 Introduction", "Provides citizens with a centralized locker to view medical encounters and upload historical diagnostic records.")
    add_bullet("3.2.3.2 Inputs", "Record title, clinical category (Consultation, Prescription, Diagnostic Report, Discharge Summary, Immunization), encounter date, clinical notes, and optional document attachment (PDF, JPG, PNG up to 5MB).")
    add_bullet("3.2.3.3 Processing", "Validates input metadata, associates the record with the patient's ABHA ID, and saves it into the records table. File attachments are handled via Supabase Storage.")
    add_bullet("3.2.3.4 Outputs", "Chronological record ledger with category badges, date stamps, and document inspection views.")
    add_bullet("3.2.3.5 Error Handling", "Rejects submissions missing required titles or dates; alerts the user if an uploaded file exceeds the 5MB limit.")

    # 3.2.4
    add_h3("3.2.4 Electronic Consent Manager & Doctor Directory")
    add_bullet("3.2.4.1 Introduction", "Empowers patients to delegate clinical record access to registered physicians across accredited hospitals with explicit time boundaries.")
    add_bullet("3.2.4.2 Inputs", "Doctor selection (searchable by doctor name or hospital name, such as AIIMS New Delhi or PGIMER Chandigarh), consent scope, and validity duration (24 Hours, 3 Days, 7 Days, 30 Days, 1 Year).")
    add_bullet("3.2.4.3 Processing", "Verifies doctor registration, calculates expiration timestamp, and creates an active consent record in the consents table. Renders the submission button with a high-tech cyber style.")
    add_bullet("3.2.4.4 Outputs", "Active consent card showing practitioner details, hospital affiliation, and expiration date, accompanied by a red 'Revoke Access' button.")
    add_bullet("3.2.4.5 Error Handling", "Prevents duplicate active consent grants to the same physician; revokes access immediately upon patient request.")

    # 3.2.5
    add_h3("3.2.5 Doctor Clinical Workspace & Digital Consultation")
    add_bullet("3.2.5.1 Introduction", "Enables licensed doctors to review consenting patient histories, record OPD consultation findings, write digital prescriptions, and order laboratory tests.")
    add_bullet("3.2.5.2 Inputs", "Patient ABHA number, clinical diagnosis, consultation notes, vital signs (BP, heart rate, temperature, SpO2), medications (name, dosage, frequency, duration), and required laboratory tests.")
    add_bullet("3.2.5.3 Processing", "Checks for an active consent token. If valid, unlocks the patient's record history, creates a new consultation record, routes the prescription to the pharmacy queue, and sends lab requisitions to the diagnostic lab desk.")
    add_bullet("3.2.5.4 Outputs", "Signed clinical consultation note, verifiable digital prescription, and lab order requisition ticket.")
    add_bullet("3.2.5.5 Error Handling", "Blocks access with a 'Consent Required' warning if the physician attempts to view a patient without an active consent grant.")

    # 3.2.6
    add_h3("3.2.6 Pharmacy Dispensation Desk & Generic Medicine Lookup")
    add_bullet("3.2.6.1 Introduction", "Allows pharmacists to inspect authentic digital prescriptions, record medicine dispensation, and suggest affordable generic alternatives.")
    add_bullet("3.2.6.2 Inputs", "Prescription ID, patient ABHA identifier, dispensation status toggle, and pharmacist notes.")
    add_bullet("3.2.6.3 Processing", "Verifies prescription authenticity, marks status as 'Dispensed' to prevent duplicate fulfillment, and provides generic drug lookup using PM Jan Aushadhi data.")
    add_bullet("3.2.6.4 Outputs", "Updated prescription status in the database, printed dispensation record, and patient audit entry.")
    add_bullet("3.2.6.5 Error Handling", "Prevents re-dispensation of previously completed prescriptions; flags invalid prescription identifiers.")

    # 3.2.7
    add_h3("3.2.7 Diagnostic Laboratory Investigation Management")
    add_bullet("3.2.7.1 Introduction", "Enables diagnostic centers to receive test orders, record specimen collection, enter quantitative findings, and publish certified reports into the patient's ABHA locker.")
    add_bullet("3.2.7.2 Inputs", "Lab order ID, specimen collection date/time, quantitative values (e.g., Hemoglobin, Fasting Blood Sugar, HbA1c, Cholesterol), reference ranges, and pathologist notes.")
    add_bullet("3.2.7.3 Processing", "Transitions order lifecycle ('Ordered' -> 'Sample Collected' -> 'Completed'), flags out-of-range critical values in red/amber, and links the completed report to the patient's locker.")
    add_bullet("3.2.7.4 Outputs", "Certified diagnostic lab report accessible to both the patient and their consulting physician.")
    add_bullet("3.2.7.5 Error Handling", "Rejects incomplete test panels; requires technician confirmation before publishing abnormal findings.")

    # 3.2.8
    add_h3("3.2.8 Administrative Governance, Staff Provisioning & Audit Log")
    add_bullet("3.2.8.1 Introduction", "Provides platform administrators (kapiilgupta05@gmail.com and tejashr94@gmail.com) with tools to onboard healthcare facilities, provision professional accounts, and inspect security audit logs.")
    add_bullet("3.2.8.2 Inputs", "Hospital / Lab / Pharmacy details (name, type, city, state, bed capacity), user creation parameters (doctor/pharmacy/lab staff credentials), user active/inactive toggles, and audit filters.")
    add_bullet("3.2.8.3 Processing", "Inserts verified healthcare facilities into the institutions table, provisions institutional staff with default passwords, allows immediate account suspension, and records all security-sensitive events.")
    add_bullet("3.2.8.4 Outputs", "Institutional registry table, staff management list, and real-time security audit log.")
    add_bullet("3.2.8.5 Error Handling", "Protects the default admin account from accidental deactivation or deletion; prevents duplicate institutional registration.")

    # 3.2.9
    add_h3("3.2.9 Preventive Health Literacy Hub & National Schemes")
    add_bullet("3.2.9.1 Introduction", "Educates citizens on preventive wellness, chronic illness management, emergency first aid, and government health schemes.")
    add_bullet("3.2.9.2 Inputs", "User height (cm) and weight (kg) for the BMI calculator; selection of disease category tabs (Cardiovascular, Diabetes, Respiratory, Hypertension, Kidney Health, Maternal Health).")
    add_bullet("3.2.9.3 Processing", "Calculates Body Mass Index (BMI = weight_kg / (height_m)^2) and displays color-coded health risk feedback. Connects users to official portals (PM-JAY, Jan Aushadhi, e-Sanjeevani, U-WIN).")
    add_bullet("3.2.9.4 Outputs", "Instant BMI classification card, disease prevention guidelines, first-aid protocol steps, and verified government portal links.")
    add_bullet("3.2.9.5 Error Handling", "Validates that height and weight are positive realistic numbers; opens external scheme links in secure tabs (rel='noopener noreferrer').")

    # 3.2.10
    add_h3("3.2.10 Four-Language Localization Engine (EN, HI, UR, PA)")
    add_bullet("3.2.10.1 Introduction", "Delivers complete linguistic accessibility across four major Indian languages: English, Hindi, Urdu, and Punjabi.")
    add_bullet("3.2.10.2 Inputs", "Language switcher selection: English ('EN' / '/'), Hindi ('हिं' / '/hi'), Urdu ('اردو' / '/ur'), Punjabi ('ਪੰ' / '/pa').")
    add_bullet("3.2.10.3 Processing", "Updates routing path segment /[lang], loads dictionary translations from lib/i18n.js, and sets the dir='rtl' HTML attribute specifically for Urdu.")
    add_bullet("3.2.10.4 Outputs", "Fully translated navigation headers, disease information cards, emergency guidance, and footer credentials.")
    add_bullet("3.2.10.5 Error Handling", "Defaults to English ('en') if an unsupported language parameter is requested.")

    add_h2("3.5 Non-Functional Requirements")
    add_h3("3.5.1 Performance")
    add_bullet("Page Rendering Speed", "Public landing pages and health literacy content shall achieve a First Contentful Paint (FCP) of under 0.8 seconds and a Largest Contentful Paint (LCP) under 1.6 seconds on a standard 4G mobile connection.")
    add_bullet("Server Action Latency", "Server Action operations—such as login verification, consent grant/revocation, and prescription creation—shall complete in less than 250 milliseconds under normal load.")
    add_bullet("Database Query Response", "Indexed lookups (retrieving user records, doctor directories, or active consents) in Supabase PostgreSQL shall return results within 40 milliseconds.")

    add_h3("3.5.2 Reliability")
    add_bullet("Service MTBF", "The production deployment shall maintain a Mean Time Between Failures (MTBF) exceeding 720 hours (30 operational days).")
    add_bullet("Data Integrity", "All database write operations (user registration, consent updates, medical records) execute atomically; partial or corrupted records are rejected.")

    add_h3("3.5.3 Availability")
    add_bullet("System Uptime", "The platform shall maintain an availability rating of 99.9% on Vercel and Supabase cloud infrastructure, excluding scheduled maintenance.")
    add_bullet("Fault Isolation", "An error occurring within one module (such as lab result entry) shall not affect the operation of unrelated modules (such as patient registration).")

    add_h3("3.5.4 Security")
    add_bullet("Cookie Encryption", "Session cookies are cryptographically signed using HMAC-SHA256, marked with httpOnly, SameSite=Lax, and Secure flags in production.")
    add_bullet("Consent-Gated Data Access", "Medical records cannot be viewed by clinical staff without an active electronic consent token linked to the doctor's account.")
    add_bullet("Forensic Audit Logging", "Every security-sensitive event (login, record creation, consent delegation, revocation, dispensation) is recorded with timestamp, actor ID, and action description.")
    add_bullet("Credential Protection", "Passwords are confirmed during entry, validated for minimum length, and service keys are held strictly in server-side environment variables.")

    add_h3("3.5.5 Maintainability")
    add_bullet("Modular Component Structure", "The UI is organized into clean, reusable components (AuthCard, ChangePasswordForm, GrantForm, HealthAwarenessHub, Shell) ensuring isolated maintenance.")
    add_bullet("Unified Data Layer", "The database layer (lib/db.js) provides a consistent CRUD interface, isolating application code from underlying database specifics.")

    add_h3("3.5.6 Portability")
    add_bullet("Cross-Device Support", "The web application renders responsively across desktop monitors, laptops, tablets, and smartphones without native installation.")
    add_bullet("Browser Compatibility", "Verified fully functional on Google Chrome, Mozilla Firefox, Microsoft Edge, and Apple Safari.")

    add_h2("3.7 Design Constraints")
    add_bullet("Architectural Standards", "The project follows Next.js 16 App Router conventions, React 19 standards, and IEEE Std 830-1998 SRS formatting.")
    add_bullet("Data Sovereignty", "All healthcare data and user credentials reside within compliant cloud regions adhering to the DPDP Act 2023.")
    add_bullet("Server-Side Security Boundary", "Database service role keys and session secret keys are restricted strictly to server-side code and are never sent to the browser.")

    add_h2("3.9 Other Requirements")
    add_bullet("Administrative Onboarding Protocol", "Hospitals, pharmacies, and labs must obtain access credentials from platform administrators (tejashr94@gmail.com and kapiilgupta05@gmail.com); self-registration is reserved strictly for patients.")
    add_bullet("Academic & Project Attribution", "The platform clearly displays its project credits in the application metadata: Team ABHA — Kapil Gupta (12404840) & Tejash Rai (12412964), Course INT252: Web App Development with ReactJS, Autumn 2026.")

    doc.add_page_break()

    # ------------------ SECTION 4: ANALYSIS MODELS ------------------
    add_h1("4. Analysis Models")
    add_p("To illustrate the operational flow of data, consent tokens, and clinical records across the platform, this section provides structured Data Flow Diagrams (DFDs) from the top-level context diagram down to subsystem processes.")

    add_h2("4.1 Data Flow Diagrams (DFD)")

    add_h3("4.1.1 Level 0 DFD (Context Diagram)")
    add_p("The Level 0 Context Diagram depicts the entire ABHA Integrated Platform as a central system interacting with external user roles:")

    table_dfd0 = doc.add_table(rows=6, cols=3)
    table_dfd0.alignment = WD_TABLE_ALIGNMENT.CENTER
    d0_hdr = table_dfd0.rows[0]
    for idx, title in enumerate(["External Entity", "Data Sent to Platform", "Data Received from Platform"]):
        c = d0_hdr.cells[idx]
        set_cell_background(c, "E2E8F0")
        set_cell_margins(c, 100, 100, 120, 120)
        p = c.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(title)
        r.font.name = "Arial"
        r.font.bold = True
        r.font.size = Pt(9.5)
        r.font.color.rgb = COLOR_BLACK

    dfd0_data = [
        ("Citizen / Patient", "14-digit ABHA number, personal demographics, password, consent grants/revocations, uploaded records.", "ABHA digital card, session cookie, medical history, prescriptions, lab results, access logs."),
        ("Doctor / Clinician", "Consultation diagnosis, clinical notes, digital prescriptions, lab test requisitions.", "Consented patient medical records, active consent status, patient prescription timeline."),
        ("Pharmacist", "Prescription verification query, dispensation status updates, dispensation notes.", "Prescription details, patient medication list, Jan Aushadhi generic alternatives."),
        ("Lab Technician", "Specimen collection status, quantitative test values, reference intervals, pathologist notes.", "Assigned lab test requisitions, patient clinical details, historical lab test orders."),
        ("Platform Administrator", "Hospital onboarding details, staff account provisioning, account status toggles, audit queries.", "System health metrics, registered facility directory, user management tables, audit trail.")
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
            run.font.color.rgb = COLOR_BLACK

    add_h3("4.1.2 Level 1 DFD (Subsystem Decomposition)")
    add_p("The Level 1 DFD breaks the system into six primary subsystems interacting with the Supabase database tables:")
    add_bullet("Process 1.0: Authentication & Identity Subsystem", "Validates 14-digit ABHA numbers, handles patient registration, validates user passwords, issues cryptographic session cookies, and manages users table records.")
    add_bullet("Process 2.0: Electronic Consent Engine", "Processes patient consent grants, verifies doctor credentials, records expiration dates, enforces instant revocation, and updates the consents table.")
    add_bullet("Process 3.0: Clinical Consultation & Records Subsystem", "Verifies active consent tokens, unlocks historical medical records for the doctor, records clinical consultation notes, and saves to the records table.")
    add_bullet("Process 4.0: Pharmacy Dispensation Subsystem", "Inspects digital prescriptions, records medicine dispensation, provides generic drug lookup, and updates the prescriptions table.")
    add_bullet("Process 5.0: Diagnostic Laboratory Subsystem", "Tracks test requisitions from doctors, logs specimen collection status, saves quantitative test values, and updates the lab_reports table.")
    add_bullet("Process 6.0: Governance & Security Audit Logger", "Intercepts system actions, facilitates institutional facility onboarding, manages user status toggles, and writes immutable entries to the audit_logs table.")

    add_h3("4.1.3 Level 2 DFD (Electronic Consent Flow)")
    add_p("The Level 2 DFD describes the detailed steps of Process 2.0 (Electronic Consent Engine):")
    add_bullet("Step 2.1: Doctor Directory Search", "The patient searches for doctors by name or by hospital affiliation (e.g. AIIMS New Delhi). The system filters active doctor records.")
    add_bullet("Step 2.2: Scope & Duration Selection", "The patient selects the access scope (Full Record, Prescriptions Only, Lab Results Only) and validity period (24 hours to 1 year).")
    add_bullet("Step 2.3: Consent Token Creation", "Clicking the cyber high-tech consent button triggers a Server Action that writes an active consent token containing patient_id, doctor_id, scope, and expires date.")
    add_bullet("Step 2.4: Clinical Access Enforcement", "When a doctor attempts to view a patient's records, the system queries for an active, unexpired consent record. If none exists, access is locked.")
    add_bullet("Step 2.5: Immediate Revocation", "If the patient clicks 'Revoke Access', the system updates the consent status to 'revoked', immediately terminating the doctor's access.")

    doc.add_page_break()

    # ------------------ SECTION 5 & 6: GITHUB & DEPLOYED LINKS ------------------
    add_h1("5. Github link")
    add_p("The complete source code for the platform—including Next.js App Router pages, Server Actions, React 19 UI components, Supabase schema scripts, and multilingual translation dictionaries—is maintained in the project GitHub repository:")

    p_git = doc.add_paragraph()
    p_git.paragraph_format.space_before = Pt(8)
    p_git.paragraph_format.space_after = Pt(14)
    r_git_lbl = p_git.add_run("Project Repository URL: ")
    r_git_lbl.font.name = "Arial"
    r_git_lbl.font.size = Pt(11)
    r_git_lbl.font.bold = True
    r_git_lbl.font.color.rgb = COLOR_BLACK

    r_git_url = p_git.add_run("https://github.com/tejashr94/abha-portal")
    r_git_url.font.name = "Arial"
    r_git_url.font.size = Pt(11)
    r_git_url.font.bold = True
    r_git_url.font.underline = True
    r_git_url.font.color.rgb = COLOR_BLACK

    add_bullet("Repository Name", "tejashr94/abha-portal")
    add_bullet("Main Branch", "main")
    add_bullet("Course & Curriculum", "INT252: Web App Development with ReactJS (Autumn 2026)")
    add_bullet("Key Technologies", "React 19, Next.js 16 (App Router), Tailwind CSS v4, Supabase (PostgreSQL)")
    add_bullet("Authors & Contributors", "Kapil Gupta (Registration No: 12404840) & Tejash Rai (Registration No: 12412964)")

    add_h1("6. DEPLOYED LINK")
    add_p("The ABHA Integrated Platform is deployed live in production on Vercel cloud infrastructure, connected directly to the cloud Supabase PostgreSQL database:")

    p_dep = doc.add_paragraph()
    p_dep.paragraph_format.space_before = Pt(8)
    p_dep.paragraph_format.space_after = Pt(14)
    r_dep_lbl = p_dep.add_run("Live Application URL: ")
    r_dep_lbl.font.name = "Arial"
    r_dep_lbl.font.size = Pt(11)
    r_dep_lbl.font.bold = True
    r_dep_lbl.font.color.rgb = COLOR_BLACK

    r_dep_url = p_dep.add_run("https://abha-portal-pearl.vercel.app")
    r_dep_url.font.name = "Arial"
    r_dep_url.font.size = Pt(11)
    r_dep_url.font.bold = True
    r_dep_url.font.underline = True
    r_dep_url.font.color.rgb = COLOR_BLACK

    add_bullet("Hosting Platform", "Vercel Cloud Platform (Global Edge Network)")
    add_bullet("Database Backend", "Supabase PostgreSQL (AWS ap-southeast-1)")
    add_bullet("Local Development Staging", "http://localhost:3000")
    add_bullet("Default Admin Account", "Username: admin  ·  Password: 123456")
    add_bullet("Lead Admin Contacts", "tejashr94@gmail.com  ·  kapiilgupta05@gmail.com")

    # Output path
    output_path = r"c:\Users\91950\Downloads\abha-portal\abha-portal\ABHA_Portal_SRS_Report.docx"
    doc.save(output_path)
    print(f"SRS Document successfully generated for INT252 in strict black at: {output_path}")

if __name__ == "__main__":
    create_srs_document()
