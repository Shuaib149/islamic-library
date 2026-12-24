from pathlib import Path
import json,re
root=Path(__file__).resolve().parent.parent/'publications'
for slug in ['quran-30-for-30','changed-by-the-quran','a-dua-away','health-and-wellbeing']:
 p=root/slug/'index.json';d=json.loads(p.read_text());chapters=[dict(title='Cover',page=1),dict(title='Publication credits & contents',page=2)]
 if slug=='quran-30-for-30':
  pages=[6,15,22,29,37,41,53,61,71,79,88,96,104,112,119,128,137,145,152,160,168,176,184,191,199,206,214,221,229,236]
  chapters += [dict(title='Introduction',page=3)]+[dict(title=f'Juz {n+1}',page=page) for n,page in enumerate(pages)]+[dict(title='About the authors',page=244),dict(title='About Yaqeen Institute',page=245)]
 elif slug=='changed-by-the-quran':
  chapters += [dict(title='Foreword',page=5)]
  text=d['pages'][2]['text'];matches=re.findall(r'(?m)^(\d+)\. (.+?)\s*\.{2,}\s*(\d+)\s*$',text)
  assert len(matches)==19,len(matches)
  chapters += [dict(title=n+'. '+title.strip(),page=int(page)) for n,title,page in matches]
 elif slug=='a-dua-away':
  titles=['Preface: Contentment is a du’a away','Change in Qadar is a du’a away','Your decision is a du’a away','Allah is a du’a away','Companionship is a du’a away','Long life is a du’a away','Protection is a du’a away','Relief is a du’a away','Changing your heart is a du’a away','Salvation on Arafah is a du’a away','The best of everything is a du’a away','Du’as recap']
  chapters += [dict(title=t,page=n) for t,n in zip(titles,[3,4,9,12,14,19,22,26,31,36,39,43])]
 else:
  chapters += [dict(title='Introduction',page=3)]
  seen=set()
  for page in d['pages']:
   m=re.match(r'حديث(\d+)\b',page['text'])
   if m and m[1] not in seen:seen.add(m[1]);chapters.append(dict(title='Hadith '+m[1],page=page['page']))
  assert len(seen)==40,len(seen)
  chapters += [dict(title='About the author',page=48)]
 assert all(1<=c['page']<=len(d['pages']) for c in chapters)
 d['chapters']=chapters;p.write_text(json.dumps(d,ensure_ascii=False,separators=(',',':')))
 print(slug,len(chapters),'navigation entries')
