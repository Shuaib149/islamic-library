"""Prepare the supplied free-sharing PDF, its stamped scans and search index.
Usage: python prepare-new-muslim-guide.py /path/to/new-muslim-guide.pdf
Needs PyMuPDF, ReportLab and Pillow. Never rewrites teaching passages from OCR.
"""
from pathlib import Path
import sys, json, re, io
import pymupdf as fitz
from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.graphics.shapes import Drawing
from reportlab.graphics import renderPDF
from PIL import Image, ImageOps, ImageDraw

root=Path(__file__).resolve().parent.parent
source=Path(sys.argv[1]); out=root/'publications/new-muslim-guide.pdf'
work=root.parent/'work/new-muslim-guide';work.mkdir(parents=True,exist_ok=True)
folder=root/'publications/new-muslim-guide';folder.mkdir(parents=True,exist_ok=True)
cover=root/'publications/covers/new-muslim-guide.png'
doc=fitz.open(source)
assert len(doc)==26,'Unexpected source edition; review page edits before rebuilding.'
original_text=[p.get_text() for p in doc]
assert 'free' in original_text[0].lower() and 'redistribute' in original_text[0].lower()
assert 'Going further' in original_text[24] and 'Essential duas' in original_text[19], 'Source layout changed; review edits.'
ink=(23/255,60/255,53/255);gold=(128/255,92/255,30/255);lightgold=(229/255,207/255,145/255);blue=(17/255,46/255,56/255)
regular='/System/Library/Fonts/Supplemental/Arial.ttf';bold='/System/Library/Fonts/Supplemental/Arial Bold.ttf'
assert Path(regular).exists() and Path(bold).exists()

def redact(p,rect,fill=(1,1,1)):
 p.add_redact_annot(fitz.Rect(rect),fill=fill,cross_out=False)
def apply(p):
 p.apply_redactions(images=2,graphics=1,text=0)
def text(p,rect,value,size=10,color=ink,boldface=False,fill=None):
 rect=fitz.Rect(rect)
 if fill:p.draw_rect(rect,color=None,fill=fill,overlay=True)
 name='md-bold' if boldface else 'md-regular';p.insert_font(fontname=name,fontfile=bold if boldface else regular)
 for n in [size,size-.3,size-.6,size-.9,size-1.2]:
  # Measure on a temporary page first; failed insert_textbox calls paint nothing.
  result=p.insert_textbox(rect,value,fontname=name,fontsize=n,lineheight=1.35,color=color,overlay=True)
  if result>=0:return
 raise RuntimeError('Replacement text does not fit: '+value[:80])
def uri(p,rect,url):
 assert url.startswith('https://muslimduas.com/')
 p.insert_link({'kind':fitz.LINK_URI,'from':fitz.Rect(rect),'uri':url})
def replacement(n,rect,value,size=10,fill=(1,1,1),link=None):
 p=doc[n-1];redact(p,rect,fill);apply(p);text(p,rect,value,size,fill=None)
 if link:uri(p,rect,link)

# Navigation-only edits: keep the original teaching text, Arabic and citations.
replacement(2,(47,487,374,552), 'and authentic hadith, with sources cited throughout. It is not a substitute for the guidance of qualified scholars. Where the schools of law (madhhabs) differ in detail, follow a reliable local teacher. Find supporting readings at muslimduas.com.',10,fill=(.965,.977,.969),link='https://muslimduas.com/islam.html')
replacement(10,(36,377,384,445),'Times shift daily with the sun and your location. Ask your local mosque for a reliable timetable. Missing a window does not erase the obligation: a missed prayer is made up as soon as remembered.',10.4)
replacement(11,(36,321,384,374),'Before you begin: make wudu, face the direction of the Kaaba (the qiblah), and hold in your heart the intention of the specific prayer.',10.4)
replacement(17,(47,353,375,420),'A realistic memorization order: Allahu Akbar and the tasbihat, then al-Fatiha a verse or two at a time, then the tashahhud and salawat. Most new Muslims are comfortable within a few weeks. Read the prayer words at muslimduas.com/duas-in-salah.html.',10,fill=(.965,.977,.969),link='https://muslimduas.com/duas-in-salah.html')
replacement(20,(36,445,384,548),'Two anchors to begin with: Ayat al-Kursi (Quran 2:255), the greatest verse of the Quran, recited morning and evening and after each prayer. Read it at muslimduas.com/quran.html. Begin the morning remembrance on the following page; in the evening, it begins Amsayna wa amsa...',10.4,link='https://muslimduas.com/quran.html#verse-2-255')
replacement(24,(36,447,384,477),'Explore the dua collections at muslimduas.com/duas.html.',9.8,link='https://muslimduas.com/duas.html')

# Resource pages describe only features actually present on MuslimDuas.
p=doc[24];redact(p,(35,318,385,542));apply(p)
text(p,(36,320,384,342),'Continue learning with MuslimDuas',13,boldface=True)
def card(p,x,y,title,body,label,url):
 r=fitz.Rect(x,y,x+166,y+82);p.draw_rect(r,color=(.82,.86,.81),fill=(.97,.98,.96),width=.6)
 text(p,(x+8,y+7,x+158,y+23),title,10.5,boldface=True)
 text(p,(x+8,y+26,x+158,y+59),body,9)
 text(p,(x+8,y+62,x+158,y+77),label,8.2,color=gold)
 uri(p,r,url)
card(p,37,348,'Quran reader','Arabic text, transliteration, and English and Urdu meanings.','muslimduas.com/quran.html','https://muslimduas.com/quran.html')
card(p,217,348,'Words of the prayer','Read the supplied in-prayer duas, with meanings and references.','muslimduas.com/duas-in-salah.html','https://muslimduas.com/duas-in-salah.html')
card(p,37,442,'Understanding Islam','An introduction to belief, the five pillars and everyday conduct.','muslimduas.com/islam.html','https://muslimduas.com/islam.html')
card(p,217,442,'Books and stories','Continue reading the library and stories with linked references.','muslimduas.com/books.html','https://muslimduas.com/books.html')
p=doc[25];redact(p,(35,39,385,126));redact(p,(47,142,375,224),(.965,.977,.969));redact(p,(36,344,384,365));apply(p)
card(p,37,42,'Duas and remembrance','Explore duas by occasion and morning and evening Adkhar.','muslimduas.com/duas.html','https://muslimduas.com/duas.html')
card(p,217,42,'Website feedback','Report a website issue or a content correction using Contact Us.','muslimduas.com/contact.html','https://muslimduas.com/contact.html')
text(p,(48,143,373,224),'Disclaimer. This guide is educational and every citation can be checked against its source. It is not a substitute for the guidance of qualified scholars. For personal rulings and the finer points where schools of law differ, ask a knowledgeable teacher at a local mosque.',10)
text(p,(37,347,383,374),'The New Muslim Guide | MuslimDuas reading edition\nOriginal source: Deen2u free-sharing edition, October 2026.',8.8,color=gold)
# Preserve original Arabic closing prayer and add a local Quran citation link.
uri(p,(54,298,367,333),'https://muslimduas.com/quran.html#verse-2-127')

# Cover: new edition identity, a MuslimDuas stamp and a QR code for its local page.
p=doc[0]
for rect in [(40,45,380,67),(40,477,381,481),(40,509,292,563),(311,484,381,565)]:redact(p,rect,blue)
apply(p)
text(p,(42,49,379,66),'A FREE GUIDE | MUSLIMDUAS EDITION',8,color=lightgold,boldface=True)
p.draw_line((42,479),(378,479),color=lightgold,width=.8)
text(p,(42,508,291,540),'MuslimDuas',20,color=lightgold,boldface=True)
text(p,(42,542,297,568),'Knowledge · Remembrance · Guidance\nOriginal source: Deen2u, October 2026. Free to share.',7.7,color=(.85,.9,.85))
qr=QrCodeWidget('https://muslimduas.com/book-new-muslim-guide.html');bounds=qr.getBounds();drawing=Drawing(58,58,transform=[58/(bounds[2]-bounds[0]),0,0,58/(bounds[3]-bounds[1]),0,0]);drawing.add(qr)
qr_pdf=fitz.open(stream=renderPDF.drawToString(drawing),filetype='pdf');p.draw_rect((317,486,379,548),color=None,fill=(1,1,1));p.show_pdf_page(fitz.Rect(319,488,377,546),qr_pdf,0);text(p,(312,551,385,565),'OPEN GUIDE',7.4,color=lightgold);uri(p,(312,484,383,568),'https://muslimduas.com/book-new-muslim-guide.html')

# Every internal page carries a modest stamp in its existing margin.
for n in range(1,len(doc)):
 p=doc[n]
 for r in p.search_for('deen2u.com'):redact(p,r+(-.8,-.4,.8,.4))
 redact(p,(35,566,385,589));apply(p)
 text(p,(307,16,384,27),'muslimduas.com',7.1,color=gold)
 p.draw_line((37,564),(383,564),color=(.68,.52,.23),width=.65)
 text(p,(37,570,180,582),'MUSLIMDUAS · READING EDITION',6.9,color=gold,boldface=True)
 text(p,(184,570,299,582),'Free to share and redistribute',6.3,color=ink)
 text(p,(340,570,385,582),f'{n+1} / 26',7,color=ink)
 uri(p,(305,14,385,30),'https://muslimduas.com/book-new-muslim-guide.html')
# Quran citations point to the existing reader; hadith identifiers stay intact as text.
for p in doc:
 for s,a in set(re.findall(r'(?<!\d)(\d{1,3}):(\d{1,3})(?!\d)',p.get_text())):
  if 1<=int(s)<=114 and 1<=int(a)<=286:
   for rect in p.search_for(s+':'+a):uri(p,rect,f'https://muslimduas.com/quran.html#verse-{int(s)}-{int(a)}')
assert not any('deen2u.com' in p.get_text().lower() for p in doc),'External navigation text remains'
assert all(l.get('kind')!=fitz.LINK_URI or l['uri'].startswith('https://muslimduas.com/') for p in doc for l in p.get_links())
chapters=[('Cover',1),('Contents and source note',2),('Welcome - becoming Muslim',3),('The Five Pillars',5),('Purification: wudu, ghusl and tayammum',7),('The five daily prayers',10),('Al-Fatiha',12),('Bowing and prostration',14),('Tashahhud and salawat',15),('Putting a prayer together',17),('Voluntary prayers',18),('Essential duas and dhikr',20),('Daily supplications',21),('Going further',25),('Resources and source credit',26)]
doc.set_toc([[1,title,page] for title,page in chapters]);doc.set_metadata({'title':'The New Muslim Guide | MuslimDuas reading edition','author':'Original source: Deen2u','subject':'Shahada, purification, prayer and daily duas; MuslimDuas reading edition','keywords':'MuslimDuas, new Muslim, Islam, prayer, wudu, duas','creator':'MuslimDuas library edition','producer':'MuslimDuas PDF preparation'})
if out.exists():out.unlink()
doc.save(out,garbage=4,deflate=True,clean=True);doc.close();final=fitz.open(out)
pages=[]
for i,p in enumerate(final):
 pix=p.get_pixmap(matrix=fitz.Matrix(1200/p.rect.width,1200/p.rect.width),alpha=False);name=f'{i+1:03d}.jpg';Image.frombytes('RGB',[pix.width,pix.height],pix.samples).save(folder/name,quality=87,optimize=True)
 # Preserve source Arabic visually; do not turn broken embedded-font extraction into searchable scripture.
 search=re.sub(r'[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff\x00]+','',p.get_text());search=re.sub(r' {2,}',' ',search)
 links=[];seen=set()
 for item in p.get_links():
  url=item.get('uri','')
  if not url.startswith('https://muslimduas.com/') or url.endswith('book-new-muslim-guide.html') or url in seen:continue
  seen.add(url);relative='./'+url.split('https://muslimduas.com/')[1]
  title={'./index.html':'MuslimDuas library','./islam.html':'Understanding Islam','./duas-in-salah.html':'Words of the prayer','./duas.html':'Duas and remembrance','./quran.html':'Quran reader','./books.html':'Explore books','./contact.html':'Contact Us'}.get(relative)
  if not title:
   m=re.search(r'#verse-(\d+)-(\d+)',relative);title='Quran '+m[1]+':'+m[2] if m else 'Read on MuslimDuas'
  links.append({'title':title,'url':relative})
 pages.append({'page':i+1,'links':links,'text':search.strip(),'image':f'./publications/new-muslim-guide/{name}','width':pix.width,'height':pix.height})
 if i in [0,1,9,10,12,16,19,23,24,25]:pix.save(work/f'final-{i+1}.png')
Image.open(folder/'001.jpg').resize((420,595)).save(cover)
(folder/'index.json').write_text(json.dumps({'pages':pages,'chapters':[{'title':title,'page':page} for title,page in chapters],'source':'Supplied Deen2u free-sharing edition, October 2026. Navigation and MuslimDuas stamp adapted.','searchNotice':'English search text; original Arabic retained in the page images.'},ensure_ascii=False,separators=(',',':')))
# Contact sheet for a full visual pass without relying only on extracted text.
thumbs=[]
for i in range(len(final)):
 img=Image.open(folder/f'{i+1:03d}.jpg');img.thumbnail((210,300));thumb=Image.new('RGB',(230,325),'#d9dfd4');thumb.paste(img,((230-img.width)//2,8));ImageDraw.Draw(thumb).text((12,309),f'Page {i+1}',fill='#173c35');thumbs.append(thumb)
sheet=Image.new('RGB',(230*4,325*7),'white')
for i,t in enumerate(thumbs):sheet.paste(t,((i%4)*230,(i//4)*325))
sheet.save(work/'all-pages.png')
print('Prepared',len(final),'stamped pages and',sum(len(p.get_links()) for p in final),'internal links:',out)
