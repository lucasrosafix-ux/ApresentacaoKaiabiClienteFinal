"""Gera convite/3d/index.html: capa e encerramento da apresentação institucional (vídeo 3D, floresta)
+ cenas próprias do convite (n3d_secoes.html), uma para cada fala da Inês, com o mesmo conteúdo do convite em Stories.
v3 (05/12): sem legenda por cima, rolagem suave entre cenas, imagem de abertura para computador e celular.
Rodar: python3 ferramentas/convite3d/gerar.py"""
import re
import pathlib
R=pathlib.Path(__file__).resolve().parents[2]
H=pathlib.Path(__file__).resolve().parent
src=R/'apresentacao/index.html'
dst=R/'convite/3d/index.html'
s=open(src).read()
A='../../apresentacao/'
s=re.sub(r"([\"'])(hero[-a-z0-9]*\.(?:mp4|jpg)|trilha\.mp3|p/p-)", lambda m:m.group(1)+A+m.group(2), s)
s=re.sub(r'<title>.*?</title>','<title>Você foi convidado para a Kaiabí</title>',s,flags=re.S)
# da institucional ficam só a capa (#hero) e o encerramento (#cta); o meio vira as cenas do convite
s=s.replace('<section class="band">\n','<section class="band" id="pilaresx">\n',1) if '<section class="band">\n' in s else s.replace('<section class="band">','<section class="band" id="pilaresx">',1)
s=s.replace('<section class="band" style="padding-top:24px">','<section class="band" id="carreirax" style="padding-top:24px">',1)
hide=['#proposito','#tunnel','#produtos','#catalogo','#como','#pilaresx','#sim','#consumo','#career','#carreirax','#planos','#trust','#fronts']
PROVA='''
<section class="x3 xall" id="prova">
 <div class="xw" style="text-align:center">
  <p class="kicker">Quem te convidou já faz parte</p>
  <div class="pcard">
   <div class="pav" id="pAv">K</div>
   <q id="pFrase">Faço parte da Kaiabí e quero você comigo nessa.</q>
   <div class="pby" id="pBy">— Kaiabí</div>
   <a class="pvid" id="pVid" target="_blank" rel="noopener" hidden>▶ Assistir o depoimento</a>
  </div>
 </div>
</section>
'''
CENAS=open(H/'n3d_secoes.html').read()
i=s.find('<section class="band" id="proposito">'); assert i>0
s=s[:i]+CENAS+PROVA+s[i:]
CSS=open(H/'n3d.css').read()
HTML=open(H/'n3d.html').read()
JS=open(H/'n3d.js').read()
css_hide=','.join(hide)+'{display:none!important}'
s=s.replace('</head>','<style>'+css_hide+CSS+'</style>\n</head>',1)
s=s.replace('</body>',HTML+'<script>'+JS+'</script>\n</body>',1)
open(dst,'w').write(s)
print('ok',len(s))
