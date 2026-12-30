"""Every picture of the stories in one sheet, once for computers and once for phones.

usage: python3 pics.py     (after screens/shoot.mjs; needs Pillow)
It prints where every picture lies; components/hero/scenes.ts has the same numbers.
"""
import json, os
from PIL import Image, ImageFilter
HERE=os.path.dirname(os.path.abspath(__file__))
R=HERE+'/../../public/'
o=HERE+'/work/screens/'
OUT=(os.environ.get('OUT') or R+'hero')+'/'
def op(p): return Image.open(p).convert('RGBA')
inv=op(R+'projects/marhaba/opening-hero.jpg'); prog=op(R+'projects/marhaba/programme-live.jpg'); gate=op(R+'marhaba/gate.webp')
# name: picture, box x y w h on the large sheet
SHEET=(1948,2222)
BOX={'gate':(gate,8,8,758,1096),'ops':(op(o+'ops.png'),782,8,1144,788),'kidi':(op(o+'kidi.png'),782,812,980,709),
     'invitation':(inv,8,1120,372,765),'programme':(prog,396,1120,330,679),
     'erp':(op(o+'erp.png'),782,1537,324,674),'parents':(op(o+'parents.png'),1122,1537,324,674),'crm':(op(o+'crm.png'),1462,1537,470,598)}
def cover(im,w,h):
    k=max(w/im.width,h/im.height); im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
    x=(im.width-w)//2; return im.crop((x,0,x+w,h))
out={}
for kind,k,q in (('wide',1,82),('slim',.56,80)):
    W,H=round(SHEET[0]*k),round(SHEET[1]*k); sheet=Image.new('RGBA',(W,H),(0,0,0,0)); m={}
    for n,(im,x,y,w,h) in BOX.items():
        x,y,w,h=[round(v*k) for v in (x,y,w,h)]; p=cover(im,w,h)
        if n!='gate':
            # repeat the edge a few pixels outwards, so nothing bleeds in when it is drawn small
            for d in range(5,0,-1): sheet.paste(p,(x-d,y)); sheet.paste(p,(x+d,y)); sheet.paste(p,(x,y-d)); sheet.paste(p,(x,y+d))
        sheet.paste(p,(x,y)); m[n]=[x,y,w,h]
    # the gate's own soft shadow, small, drawn from its outline
    sx,sy,sw,sh=[round(v*k) for v in (8,1900,200,290)]
    a=gate.getchannel('A').resize((round(sw*.72),round(sw*.72*gate.height/gate.width)),Image.LANCZOS); g=Image.new('L',(sw,sh),0); g.paste(a,((sw-a.width)//2,(sh-a.height)//2)); g=g.filter(ImageFilter.GaussianBlur(9*k))
    s=Image.merge('RGBA',[Image.new('L',(sw,sh),v) for v in (27,11,69)]+[g]); sheet.paste(s,(sx,sy)); m['shade']=[sx,sy,sw,sh]
    m['shadeFit']=[round(sw/a.width,4),round(sh/a.height,4)]
    sheet.save(f'{OUT}pics-{kind}.webp',quality=q,method=6,alpha_quality=90); out[kind]={'w':W,'h':H,**m}
    print(kind,W,H,os.path.getsize(f'{OUT}pics-{kind}.webp')//1024,'KB')
print(json.dumps(out))
