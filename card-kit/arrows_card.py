import sys
from PIL import Image, ImageDraw, ImageFont
from functools import lru_cache
import re
W,H=1080,1350
S=2
BG='#fff8ed'; HEAD='#f6e8db'; NV='#253651'; INK='#212b38'; CL='#903c22'; RULE='#b9a994'; MUTED='#594f46'; NO='#f3e4dc'; YES='#e3eaf1'; NOTE='#eee0d3'; WHT='#fffdf9'
im=None; d=None
@lru_cache(None)
def font(n,k='Regular'):
    name='NotoSans-'+k if k!='Num' else 'NotoSerifDisplay-Regular'
    if k.startswith('Math'):
        suffix='-Bold' if k!='MathRegular' else ''
        return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+suffix+'.ttf',n*S)
    return ImageFont.truetype('/usr/share/fonts/truetype/noto/'+name+'.ttf',n*S)
def text(x,y,s,n=27,k='Regular',c=INK,center=False,maxw=None):
    f=font(n,k); chunks=[]
    for part in s.split('≥'):
        if chunks: chunks.append(('≥',font(n,'Math'+k)))
        chunks.append((part,f))
    length=sum(d.textlength(part,font=face) for part,face in chunks)/S
    if maxw is not None: assert length<=maxw, (s,length,maxw)
    pos=(x-length/2 if center else x)*S
    baseline=y*S-f.getbbox('H',anchor='ls')[1]
    for part,face in chunks:
        for match in re.finditer(r'\b(?:offer|consider)\b',part,flags=re.I):
            left=pos+d.textlength(part[:match.start()],font=face)
            right=left+d.textlength(match.group(),font=face)
            ink_top=face.getbbox(match.group(),anchor='ls')[1]
            ink_bottom=face.getbbox(match.group(),anchor='ls')[3]
            d.rounded_rectangle((left-2*S,baseline+ink_top-2*S,right+2*S,baseline+ink_bottom+2*S),radius=2*S,fill='#ffe274')
        d.text((pos,baseline),part,font=face,fill=c,anchor='ls')
        pos+=d.textlength(part,font=face)
def para(x,y,vals,n=26,lead=33,k='Regular',c=INK,maxw=875):
    for i,s in enumerate(vals): text(x,y+lead*i,s,n,k,c,maxw=maxw)
def box(x,y,xx,yy,c,r=0):
    d.rounded_rectangle((x*S,y*S,xx*S,yy*S),radius=r*S,fill=c)
def line(points,c,w=2):
    d.line([(x*S,y*S) for x,y in points],fill=c,width=w*S,joint='curve')
def arrow(x,y,yy):
    line([(x,y),(x,yy),(x-8,yy-8)],CL,2); line([(x,yy),(x+8,yy-8)],CL,2)

# Facebook footer (page name + verified page URL, right-aligned) and four-edge watermark.
from PIL import Image, ImageDraw, ImageFont
WM_TEXT='Dr. Mostafa ElGendy \u00b7 MRCOG'
WM_FILL=(90,55,105,105)   # grey-plum, faint
PAGE='MRCOG Tools by Dr. Mostafa'
URL='facebook.com/1587736961080629'
FB='/usr/share/fonts/truetype/noto/NotoSans-'
def fb_footer(im, name_y=1296, url_y=1320, x=1025, title_fill='#243655', url_fill='#243655',
              title_sz=25, url_sz=27, x_min=470, y_min=1270, y_max=1332):
    d=ImageDraw.Draw(im)
    f1=ImageFont.truetype(FB+'SemiBold.ttf',title_sz); f2=ImageFont.truetype(FB+'Regular.ttf',url_sz)
    for yy,s,ft,fill in ((name_y,PAGE,f1,title_fill),(url_y,URL,f2,url_fill)):
        bb=d.textbbox((x,yy),s,font=ft,anchor='rm')
        assert bb[0]>=x_min and bb[1]>=y_min and bb[3]<=y_max, ('footer collides',s,bb)
        d.text((x,yy),s,font=ft,fill=fill,anchor='rm')
    return im
def watermark(im, top_y=4, bottom_y=None, left_inset=8, right_inset=8, size=9):
    W,Hh=im.size
    bottom_y=Hh-size-5 if bottom_y is None else bottom_y
    layer=Image.new('RGBA',im.size,(0,0,0,0)); dl=ImageDraw.Draw(layer)
    f=ImageFont.truetype(FB+'Medium.ttf',size)
    txt=' '.join(WM_TEXT)
    dl.text((W//2,top_y),txt,font=f,fill=WM_FILL,anchor='mt')
    dl.text((W//2,bottom_y),txt,font=f,fill=WM_FILL,anchor='mt')
    bb=dl.textbbox((0,0),txt,font=f,anchor='lt')
    tw,th=bb[2]-bb[0],bb[3]-bb[1]
    strip=Image.new('RGBA',(tw+4,th+4),(0,0,0,0)); ds=ImageDraw.Draw(strip)
    ds.text((2-bb[0],2-bb[1]),txt,font=f,fill=WM_FILL,anchor='lt')
    left=strip.rotate(90,expand=True); right=strip.rotate(-90,expand=True)
    layer.alpha_composite(left,(left_inset,Hh//2-left.size[1]//2))
    layer.alpha_composite(right,(W-right_inset-right.size[0],Hh//2-right.size[1]//2))
    return Image.alpha_composite(im.convert('RGBA'),layer).convert('RGB')

def width(s,n,k='Regular'):
    f=font(n,k)
    return sum(d.textlength(x,font=f)/S for x in s.split('≥')) + s.count('≥')*d.textlength('≥',font=font(n,'Math'+k))/S

def fit(s,n,w,k='Regular'):
    while width(s,n,k)>w: n-=1
    return n

def wrap(s,n,w,k='Regular'):
    rows=[]
    for p in s.split('\n'):
        row=''
        for w0 in p.split():
            nextrow=(row+' '+w0).strip()
            if width(nextrow,n,k)>w and row:
                rows.append(row); row=w0
            else: row=nextrow
        if row: rows.append(row)
    return rows

def render(card,out):
    global im,d
    im=Image.new('RGB',(W*S,H*S),BG); d=ImageDraw.Draw(im)

    date, slug, cat, title, subtitle, steps, band, branches, lower, tagline, source = card
    box(0,0,1080,213,HEAD)
    line([(57,48),(1023,48)],CL,3)
    text(58,65,'MY GUIDELINES / '+cat,19,'Bold',CL)
    tsize=fit(title,84,967,'ExtraBold')
    text(56,103+(84-tsize)//3,title,tsize,'ExtraBold',NV,maxw=967)
    text(58,178,subtitle,fit(subtitle,27,963))
    for bn,lead,gap in [(25,31,18),(25,30,15),(25,29,13),(24,29,13),(24,28,11)]:
        def bh(v,ww): return len(wrap(v,bn,ww))*lead
        height=0
        for st in steps: height+=38+bh(st[1],848)+gap
        height+=60+gap
        for key,h,body in branches: height+=48+bh(body,752)+gap
        for h,body in lower: height+=43+bh(body,921)+gap
        if 232+height<=1167: break
    else: raise ValueError((title,height))
    spare=1167-232-height
    pad=min(9,spare//max(1,len(steps)+len(branches)+len(lower)+1))
    y=232
    for i,(h,body) in enumerate(steps):
        b=wrap(body,bn,848)
        height=38+len(b)*lead
        text(56,y,f'{i+1:02}',46,'Num',CL)
        line([(125,y),(125,y+height-3)],RULE,2)
        text(149,y,h,fit(h,27,866,'Bold'),'Bold',NV)
        para(149,y+36,b,bn,lead,maxw=850)
        arrow(87,y+48,y+height+gap+pad-5)
        y+=height+gap+pad
    box(56,y,1024,y+50,NV,4)
    text(540,y+13,band,fit(band,28,934,'Bold'),'Bold',WHT,True,maxw=934)
    root=y+50
    y+=60+gap+pad
    starts=[]
    for key,h,body in branches:
        starts.append(y+23)
        b=wrap(body,bn,752)
        hh=48+len(b)*lead+pad
        iscl=key in ('NO','EXCEPTION','<26+0','<30+0','<45')
        pc=CL if iscl else NV
        box(121,y+7,204,y+39,pc,3)
        text(162.5,y+13,key,fit(key,22,74,'Bold'),'Bold',WHT,True)
        box(222,y,1024,y+hh,NO if iscl else YES,8)
        text(242,y+9,h,fit(h,26,759,'Bold'),'Bold',pc,maxw=759)
        para(242,y+43,b,bn,lead,maxw=752)
        y+=hh+gap
    line([(88,root),(88,starts[-1])],NV,2)
    for yy in starts:
        line([(88,yy),(118,yy),(112,yy-5)],NV,2); line([(118,yy),(112,yy+5)],NV,2)
    for i,(h,body) in enumerate(lower):
        b=wrap(body,bn,921)
        box(56,y,1024,y+43+len(b)*lead,NOTE,7)
        text(74,y+8,h,fit(h,25,916,'Bold'),'Bold',CL)
        para(74,y+39,b,bn,lead,maxw=921)
        y+=43+len(b)*lead+gap+pad
    if y>1178: raise ValueError((title,y))
    line([(56,1184),(1024,1184)],RULE)
    text(56,1203,tagline,fit(tagline,29,965,'Bold'),'Bold',NV,maxw=967)
    line([(56,1249),(1024,1249)],RULE)
    text(56,1262,source,fit(source,22,965),'Regular',MUTED)
    text(56,1290,'Dr. Mostafa ElGendy - MRCOG',25,'Bold',NV)
    im=im.resize((W,H),Image.Resampling.LANCZOS)
    im=fb_footer(im, name_y=1288, url_y=1314, y_max=1326)
    im=watermark(im)
    im.save(out,optimize=True)
    print('saved',out,bn,lead,gap,pad,y)

ARROWS_DATA = {
'2026-12-26':('Gestational-Diabetes','OBSTETRIC CLINICAL FLOWCHARTS','Gestational diabetes','NICE diagnosis / one raised OGTT value is enough',
 [('OFFER A 75 g, 2-HOUR OGTT','Previous GDM: offer early glucose self-monitoring or an OGTT as soon as possible after booking. If early OGTT is normal, repeat at 24-28 weeks. Other risk factors: test at 24-28 weeks if BMI 30 kg/m2 or more, previous baby 4.5 kg or more, first-degree relative with diabetes, or ethnicity with high diabetes prevalence.'),
  ('CHECK BOTH PLASMA VALUES','Fasting 5.6 mmol/L or more, or 2-hour 7.8 mmol/L or more.')],
 'DOES EITHER VALUE MEET ITS CUT-OFF?',
 [('NO','CRITERIA NOT MET ON THIS TEST','Routine glycosuria: consider testing if 2+ once or 1+ on 2 occasions.'),
  ('YES','GESTATIONAL DIABETES','Offer joint diabetes and antenatal review within 1 week. Inform primary care. Teach self-monitoring; refer to a dietitian.')],
 [('INITIAL TREATMENT FOR GDM','Everyone: diet and exercise. Fasting under 7.0: offer metformin if targets unmet in 1-2 weeks. Fasting 7.0 or more: offer insulin from day one, with or without metformin. Exception: fasting 6.0-6.9 with macrosomia or hydramnios, consider day-one insulin.')],
 'One raised value is enough. Keep diagnosis and targets separate.','NICE NG3 1.2 - Follow local protocol'),
'2026-12-27':('Reduced-Fetal-Movements','OBSTETRIC CLINICAL FLOWCHARTS','Reduced fetal movements','Initial assessment / do not wait for a formal kick count',
 [('CONFIRM FETAL VIABILITY','Ask about the change from her usual pattern. Check the fetal heartbeat with handheld Doppler. If not confirmed, refer immediately for ultrasound.'),
  ('ASSESS THE PREGNANCY','Review risks for fetal growth restriction (FGR) or stillbirth. Check BP and urine. Measure fundal height unless she already has serial growth scans.')],
 'VIABILITY CONFIRMED: 26+0 WEEKS OR LATER?',
 [('NO','ASSESS BY GESTATION','Confirm the fetal heartbeat. From 24+0 weeks, take a history for other stillbirth or early FGR risk factors.'),
  ('YES','ARRANGE COMPUTERISED CTG','Assess for acute compromise. If CTG is abnormal, discuss intervention with a senior obstetrician. Base birth decisions on gestation and the degree of abnormality.')],
 [('ULTRASOUND & SAFETY-NET','After 28+0 weeks, check for persistent reduced movements despite normal CTG, additional FGR/stillbirth risks and no scan in the last 2 weeks. If indicated, scan promptly for growth, fluid and umbilical artery Doppler. Reassess if reduced movements recur, even after normal tests.')],
 'A heartbeat is a first check, not the whole assessment.','RCOG Green-top 57, 2nd edition - Follow local protocol'),
'2026-12-28':('Suspected-P-PROM','OBSTETRIC EMERGENCIES','Suspected P-PROM','Preterm prelabour rupture of membranes / diagnosis and first steps',
 [('HISTORY & SPECULUM EXAM','Offer speculum examination to look for pooling if the history suggests P-PROM. Do not use nitrazine or test for P-PROM once labour is established.')],
 'IS AMNIOTIC FLUID POOLING?',
 [('NO','TEST VAGINAL FLUID: IGFBP-1 OR PAMG-1','Negative with no visible fluid: no prophylactic antibiotics; explain P-PROM is unlikely and advise return if symptoms recur. Positive: use clinical condition, history and gestation to offer P-PROM care or reassess later.'),
  ('YES','MANAGE AS P-PROM','No further diagnostic test for rupture. Offer oral erythromycin 250 mg four times daily, up to 10 days or until established labour, whichever is sooner. If unsuitable, consider oral penicillin for the same duration. Do not use co-amoxiclav for prophylaxis.')],
 [('ASSESS FOR INTRAUTERINE INFECTION','Use clinical assessment plus CRP, white cell count and fetal heart rate on CTG. Do not use any one result alone. If findings disagree, observe and consider repeating tests.')],
 'No pooling? Test the fluid. Never act on a result in isolation.','NICE NG25 1.3-1.5 - Follow local protocol'),
'2026-12-29':('Breech-at-Term','OBSTETRIC CLINICAL FLOWCHARTS','Persistent breech at term','Counselling and planning the place and mode of birth',
 [('DISCUSS EXTERNAL CEPHALIC VERSION','Offer ECV at term unless absolutely contraindicated. If declined or unsuccessful, discuss planned vaginal breech birth and caesarean, including immediate and future maternal risks.'),
  ('LOOK FOR FACTORS THAT RAISE PERINATAL RISK','Check for footling breech, hyperextended neck on scan, estimated fetal weight >3.8 kg or <10th centile, fetal compromise or another indication for caesarean.')],
 'ANY FACTOR THAT MAKES VAGINAL BIRTH HIGHER RISK?',
 [('NO','IF VAGINAL BREECH BIRTH IS PLANNED','A skilled attendant is essential. Plan birth where immediate caesarean is available. If skills are limited locally, offer antenatal referral to a more experienced unit.'),
  ('YES','RECOMMEND CAESAREAN','Explain the increased perinatal risk with planned vaginal birth. Discuss the trade-off between neonatal benefit and maternal surgical risk.')],
 [('IF SHE PRESENTS IN UNPLANNED BREECH LABOUR','Use the stage of labour, risk factors, available expertise and informed consent. Do not routinely offer caesarean near or in active second stage.')],
 'Discuss both options. Plan for labour starting.','RCOG Green-top 20b, 4th edition • Follow local protocol'),
}

if __name__=='__main__':
    date=sys.argv[1]; out=sys.argv[2]
    slug,cat,title,sub,steps,band,branches,lower,tag,src=ARROWS_DATA[date]
    render((date,slug,cat,title,sub,steps,band,branches,lower,tag,src),out)
