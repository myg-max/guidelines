# ---------------------------------------------------------------------------
# G60 "Guideline in 60 seconds" card, 1080x1350.
# Navy header + gold strip, five numbered rows, pearl box, navy footer.
# Two variants:
#   app/Telegram master : credit + source + site link, no page footer, no watermark
#   Facebook master     : same card, no site link, page name + verified page URL
#                         footer, four-edge watermark
# Run: python3 g60_card.py 2026-12-30 app.png fb.png
# ---------------------------------------------------------------------------
import sys
from PIL import Image,ImageDraw,ImageFont
from cards_data import CARDS

WM_TEXT='Dr. Mostafa ElGendy \u00b7 MRCOG'
WM_FILL=(90,55,105,105)
PAGE='MRCOG Tools by Dr. Mostafa'
URL='facebook.com/1587736961080629'
NOTO='/usr/share/fonts/truetype/noto/NotoSans-'
BG='#eef5fb'; NAVY='#123a63'; GOLD='#e5b963'; KICK='#ffe5aa'; SUB='#cfe3f7'; FOOT='#1e2357'; INK='#17283a'
F='/usr/share/fonts/truetype/dejavu/DejaVuSans'
font=lambda sz,b=False:ImageFont.truetype(F+('-Bold' if b else '')+'.ttf',sz)

def _watermark(im, top_y=2, bottom_y=1332, left_inset=8, right_inset=8, size=9):
    W,Hh=im.size
    layer=Image.new('RGBA',im.size,(0,0,0,0)); dl=ImageDraw.Draw(layer)
    f=ImageFont.truetype(NOTO+'Medium.ttf',size)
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

def build(title1,title2,subtitle,rows,pearl_head,pearl_body,source,out,facebook=False):
    im=Image.new('RGB',(1080,1350),BG); d=ImageDraw.Draw(im)
    def text(x,y,s,sz,c,b=False,anchor='lt'): d.text((x,y),s,font=font(sz,b),fill=c,anchor=anchor)
    def wrap(s,sz,w,b=False):
        f=font(sz,b); a=[]; line=''
        for word in s.split():
            v=(line+' '+word).strip()
            if line and f.getlength(v)>w: a.append(line); line=word
            else: line=v
        return a+[line]
    d.rounded_rectangle((0,-56,1080,257),radius=62,fill=NAVY); d.rectangle((0,0,1080,13),fill=GOLD)
    text(60,40,'GUIDELINE IN 60 SECONDS',26,KICK,True)
    text(60,84,title1,59,'#fff',True); text(60,152,title2,59,'#fff',True)
    text(62,222,subtitle,26,SUB)
    for i,(label,body,c,bg) in enumerate(rows,1):
        y=274+(i-1)*174
        d.rounded_rectangle((42,y,1038,y+156),radius=28,fill=bg,outline=c,width=2)
        d.rounded_rectangle((54,y+11,269,y+145),radius=22,fill=c)
        ls=wrap(label,24,186,True); text(162,y+20,str(i),32,'#fff',True,'mt')
        for j,l in enumerate(ls): text(162,y+65+j*28,l,24,'#fff',True,'mt')
        bs=wrap(body,29,721); assert len(bs)<=4,(label,bs)
        for j,l in enumerate(bs): text(289,y+(156-34*len(bs))//2+j*34,l,29,INK)
    d.rounded_rectangle((42,1148,1038,1229),radius=19,fill='#fff',outline='#162940',width=2)
    text(60,1163,pearl_head,23,'#162940',True); text(60,1196,pearl_body,21,'#162940')
    d.rectangle((0,1247,1080,1350),fill=FOOT)
    text(49,1269,'Dr. Mostafa ElGendy - MRCOG',27,'#fff',True)
    text(49,1310,source,20,'#edf0ff')
    if facebook:
        d.text((1002,1272),PAGE,font=ImageFont.truetype(NOTO+'SemiBold.ttf',23),fill='#FFFFFF',anchor='rm')
        d.text((1002,1297),URL,font=ImageFont.truetype(NOTO+'Regular.ttf',25),fill='#F8E6B9',anchor='rm')
        im=_watermark(im, top_y=2, bottom_y=1332, size=9)
    else:
        text(698,1310,'myg-max.github.io/guidelines/',20,'#edf0ff')
    im.save(out,optimize=True); print('saved',out)

if __name__=='__main__':
    date=sys.argv[1]; c=CARDS[date]
    build(*c,sys.argv[2],facebook=False)
    build(*c,sys.argv[3],facebook=True)
