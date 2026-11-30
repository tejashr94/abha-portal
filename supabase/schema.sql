-- ABHA Integrated Platform - Supabase schema (run in Supabase SQL Editor)
create table if not exists institutions (
  id text primary key, name text not null, type text not null, city text, state text,
  verified boolean default true, beds int default 0, created_at timestamptz default now());

create table if not exists users (
  id text primary key, role text not null check (role in ('patient','doctor','pharmacy','lab','admin')),
  name text not null, username text unique not null, password text default '123456', email text, phone text,
  abha_number text unique, abha_address text unique, dob date, gender text, blood_group text,
  address text, institution_id text references institutions(id) on delete set null, specialty text,
  active boolean default true, created_at timestamptz default now());

alter table users add column if not exists address text;

create table if not exists records (
  id text primary key, patient_id text references users(id) on delete cascade, doctor_id text references users(id) on delete set null,
  institution_id text references institutions(id) on delete set null, type text not null, title text not null,
  diagnosis text, notes text, vitals jsonb default '{}', date date, source text default 'doctor',
  file_name text, file_size int, file_url text, created_at timestamptz default now());

create table if not exists prescriptions (
  id text primary key, patient_id text references users(id) on delete cascade, doctor_id text references users(id) on delete set null,
  record_id text, items jsonb not null default '[]', status text default 'pending', pharmacy_id text, date date, created_at timestamptz default now());

create table if not exists lab_reports (
  id text primary key, patient_id text references users(id) on delete cascade, doctor_id text references users(id) on delete set null,
  lab_id text references users(id) on delete set null, test text not null, status text default 'ordered', result text, flag text,
  file_name text, file_url text, date date, created_at timestamptz default now());

create table if not exists consents (
  id text primary key, patient_id text references users(id) on delete cascade, doctor_id text references users(id) on delete cascade,
  scope text default 'Full record', status text default 'pending' check (status in ('pending','active','revoked','denied')),
  expires date, emergency boolean default false, created_at timestamptz default now());

create table if not exists audit_logs (
  id text primary key, actor_id text, actor_name text, role text, action text not null, target text, patient_id text,
  created_at timestamptz default now());

create index if not exists idx_records_patient on records(patient_id);
create index if not exists idx_consents_pair on consents(doctor_id, patient_id);
create index if not exists idx_audit_patient on audit_logs(patient_id);

-- Row Level Security: all access goes through the Next.js server using the SERVICE ROLE key.
alter table institutions enable row level security; alter table users enable row level security;
alter table records enable row level security; alter table prescriptions enable row level security;
alter table lab_reports enable row level security; alter table consents enable row level security;
alter table audit_logs enable row level security;

-- Grant access to service_role, authenticated, and anon
grant usage on schema public to postgres, anon, authenticated, service_role;
grant all on all tables in schema public to postgres, anon, authenticated, service_role;
grant all on all sequences in schema public to postgres, anon, authenticated, service_role;
grant all on all routines in schema public to postgres, anon, authenticated, service_role;

alter default privileges in schema public grant all on tables to postgres, anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to postgres, anon, authenticated, service_role;
alter default privileges in schema public grant all on routines to postgres, anon, authenticated, service_role;

-- Storage bucket for uploaded documents
insert into storage.buckets (id, name, public) values ('records', 'records', true) on conflict do nothing;

-- ---------- SEED DATA (matches lib/mockdata.js) ----------
insert into institutions (id,name,type,city,state,verified,beds) values
('inst_aiims','AIIMS New Delhi','Hospital','New Delhi','Delhi',true,2478),
('inst_pgi','PGIMER Chandigarh','Hospital','Chandigarh','Chandigarh',true,1900),
('inst_dmch','DMC Hospital Ludhiana','Hospital','Ludhiana','Punjab',true,1200),
('inst_cmc','CMC Vellore','Hospital','Vellore','Tamil Nadu',true,2700),
('inst_jak','Jan Aushadhi Kendra','Pharmacy','Ludhiana','Punjab',true,0),
('inst_apollo','Apollo Pharmacy','Pharmacy','Mumbai','Maharashtra',true,0),
('inst_lal','Dr Lal PathLabs','Laboratory','New Delhi','Delhi',true,0),
('inst_srl','SRL Diagnostics','Laboratory','Pune','Maharashtra',true,0),
('inst_nha','National Health Authority','Authority','New Delhi','Delhi',true,0) on conflict do nothing;

insert into users (id,role,name,username,password,email,phone,abha_number,abha_address,dob,gender,blood_group,institution_id,specialty) values
('usr_admin','admin','NHA Administrator','admin','123456','admin@nha.gov.in','9810000001',null,'admin@abdm','1985-01-01','Other','O+','inst_nha',null),
('usr_d1','doctor','Dr. Ananya Sharma','dr.ananya','123456','ananya@aiims.edu','9810000002','71111122223333','dr.ananya@abdm','1984-03-12','Female','B+','inst_aiims','General Medicine'),
('usr_d2','doctor','Dr. Rohan Mehta','dr.rohan','123456','rohan@pgimer.edu','9810000003','71444455556666','dr.rohan@abdm','1980-07-22','Male','A+','inst_pgi','Cardiology'),
('usr_ph1','pharmacy','Jan Aushadhi Kendra - Ludhiana','pharma.jak','123456','jak.ldh@pmbjp.in','9810000004',null,'pharma.jak@abdm',null,null,null,'inst_jak',null),
('usr_lab1','lab','Dr Lal PathLabs - Delhi','lab.lal','123456','delhi@lalpath.in','9810000005',null,'lab.lal@abdm',null,null,null,'inst_lal',null),
('usr_p1','patient','Kapil Gupta','kapil','123456','kapil@example.com','9876500001','91123456789012','kapil.gupta@abdm','2003-05-14','Male','B+',null,null),
('usr_p2','patient','Tejash Rai','tejash','123456','tejash@example.com','9876500002','91987654321098','tejash.rai@abdm','2003-09-02','Male','O+',null,null),
('usr_p3','patient','Meera Kaur','meera','123456','meera@example.com','9876500003','91555566667777','meera.kaur@abdm','1991-11-30','Female','A-',null,null),
('usr_p4','patient','Arjun Singh','arjun','123456','arjun@example.com','9876500004','91222233334444','arjun.singh@abdm','1975-02-18','Male','AB+',null,null) on conflict do nothing;

insert into records (id,patient_id,doctor_id,institution_id,type,title,diagnosis,notes,vitals,date,source,file_name) values
('rec_1','usr_p1','usr_d1','inst_aiims','Consultation','Seasonal fever & cough','Viral upper respiratory infection','Rest, hydration, steam inhalation.','{"sys":122,"dia":80,"hr":88,"temp":100.2,"spo2":97,"weight":68}','2026-06-14','doctor',null),
('rec_2','usr_p1','usr_d1','inst_aiims','Consultation','Follow-up visit','Resolved URTI','Symptoms resolved.','{"sys":118,"dia":78,"hr":76,"temp":98.4,"spo2":99,"weight":68}','2026-06-20','doctor',null),
('rec_3','usr_p1','usr_d2','inst_pgi','Consultation','Routine cardiac screening','Normal ECG','Advised regular exercise.','{"sys":120,"dia":80,"hr":72,"temp":98.6,"spo2":99,"weight":67}','2026-08-02','doctor',null),
('rec_4','usr_p1','usr_d1','inst_aiims','Vaccination','Influenza vaccine 2026','Immunisation','Quadrivalent vaccine.','{"sys":119,"dia":79,"hr":74,"temp":98.5,"spo2":99,"weight":67}','2026-09-10','doctor',null),
('rec_5','usr_p1','usr_d1','inst_aiims','Imaging','Chest X-ray PA view','No active lung lesion','Clear lung fields.','{"sys":121,"dia":81,"hr":79,"temp":98.6,"spo2":98,"weight":67}','2026-10-18','doctor','chest-xray.pdf'),
('rec_6','usr_p2','usr_d1','inst_aiims','Consultation','Migraine evaluation','Migraine without aura','Avoid triggers.','{"sys":116,"dia":76,"hr":70,"temp":98.2,"spo2":99,"weight":72}','2026-09-25','doctor',null),
('rec_7','usr_p3','usr_d1','inst_aiims','Discharge Summary','Appendectomy discharge','Acute appendicitis - lap appendectomy','Wound care 10 days.','{"sys":112,"dia":72,"hr":80,"temp":98.8,"spo2":98,"weight":58}','2026-07-11','doctor',null),
('rec_8','usr_p4','usr_d2','inst_pgi','Consultation','Hypertension review','Stage 1 hypertension','Start Amlodipine 5mg.','{"sys":148,"dia":94,"hr":84,"temp":98.4,"spo2":97,"weight":82}','2026-10-05','doctor',null) on conflict do nothing;

insert into prescriptions (id,patient_id,doctor_id,record_id,items,status,pharmacy_id,date) values
('rx_1','usr_p1','usr_d1','rec_1','[{"drug":"Paracetamol 650mg","dose":"1 tablet","freq":"TDS","days":5},{"drug":"Cetirizine 10mg","dose":"1 tablet","freq":"HS","days":5}]','dispensed','usr_ph1','2026-06-14'),
('rx_2','usr_p1','usr_d2','rec_3','[{"drug":"Vitamin D3 60000 IU","dose":"1 sachet","freq":"Weekly","days":56}]','pending',null,'2026-08-02'),
('rx_3','usr_p2','usr_d1','rec_6','[{"drug":"Sumatriptan 50mg","dose":"1 tablet","freq":"SOS","days":10}]','pending',null,'2026-09-25'),
('rx_4','usr_p4','usr_d2','rec_8','[{"drug":"Amlodipine 5mg","dose":"1 tablet","freq":"OD","days":30}]','pending',null,'2026-10-05') on conflict do nothing;

insert into lab_reports (id,patient_id,doctor_id,lab_id,test,status,result,flag,file_name,date) values
('lab_1','usr_p1','usr_d1','usr_lab1','Complete Blood Count (CBC)','completed','Hb 14.2 g/dL, WBC 7,200/uL, Platelets 2.4 lakh/uL','normal','cbc-report.pdf','2026-06-15'),
('lab_2','usr_p1','usr_d2','usr_lab1','Lipid Profile','completed','Total Cholesterol 212, LDL 134, HDL 48 mg/dL','abnormal','lipid-profile.pdf','2026-08-03'),
('lab_3','usr_p1','usr_d1','usr_lab1','HbA1c','ordered',null,null,null,'2026-11-20'),
('lab_4','usr_p4','usr_d2','usr_lab1','Kidney Function Test','ordered',null,null,null,'2026-11-22') on conflict do nothing;

insert into consents (id,patient_id,doctor_id,scope,status,expires,emergency) values
('con_1','usr_p1','usr_d1','Full record','active','2027-12-31',false),
('con_2','usr_p1','usr_d2','Full record','pending',null,false),
('con_3','usr_p2','usr_d1','Full record','active','2027-12-31',false),
('con_4','usr_p3','usr_d1','Full record','active','2027-12-31',false),
('con_5','usr_p4','usr_d2','Full record','active','2027-12-31',false),
('con_6','usr_p3','usr_d2','Full record','revoked',null,false) on conflict do nothing;
