import pypdf
import sys

def parse_pdf(pdf_path, out_path):
    with open(pdf_path, 'rb') as f:
        reader = pypdf.PdfReader(f)
        text = ''
        for page in reader.pages:
            text += page.extract_text() + '\n\n'
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(text)

parse_pdf('PRD Full Stack Training.pdf', 'prd.md')
