$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$outDir = Join-Path $root 'ads'
New-Item -ItemType Directory -Path $outDir -Force | Out-Null
$outFile = Join-Path $outDir '恆星魔力-948x50.gif'

# The wordmark uses this site's own logo. Remaining artwork is geometric.
$filter = @'
[0:v]format=rgba,drawbox=x=0:y=0:w=948:h=50:color=0x071522:t=fill,drawbox=x=0:y=0:w=948:h=2:color=0xc9a75b:t=fill,drawbox=x=0:y=48:w=948:h=2:color=0xc9a75b:t=fill,drawbox=x=4:y=4:w=940:h=42:color=0x2f6072:t=1,drawbox=x=238:y=9:w=1:h=32:color=0x5d8792:t=fill,drawbox=x=714:y=9:w=1:h=32:color=0x5d8792:t=fill[base];
[1:v]format=rgba,drawbox=x=33:y=3:w=14:h=44:color=0x79dff4@0.70:t=fill,gblur=sigma=8:planes=15,colorchannelmixer=aa=0.55[beam];
[2:v]format=rgba,scale=180:90,crop=180:50:0:20[logo];
[base][beam]overlay=x='mod(t*280,1050)-70':y=1:eval=frame:shortest=1[lit];
[lit][logo]overlay=x=28:y=0:shortest=1,drawtext=fontfile='C\:/Windows/Fonts/msjh.ttc':text='跨平台冒險・夥伴再次集結':fontcolor=0xc8e8e8:fontsize=19:x=328:y=12,drawbox=x=743:y=7:w=177:h=36:color=0xcea95b:t=fill,drawbox=x=746:y=10:w=171:h=30:color=0xffe29a:t=1,drawtext=fontfile='C\:/Windows/Fonts/msjhbd.ttc':text='立即加入  ›':fontcolor=0x092033:fontsize=20:x=771:y=11,drawtext=fontfile='C\:/Windows/Fonts/seguisym.ttf':text='✦':fontcolor=0x6fd9ed:fontsize=11:x=13:y=27:enable='lt(mod(t,1.8),0.8)',drawtext=fontfile='C\:/Windows/Fonts/seguisym.ttf':text='✦':fontcolor=0xeacb75:fontsize=10:x=684:y=4:enable='between(mod(t+0.7,2),0,0.7)'[v];
[v]split[a][b];[a]palettegen=max_colors=128:stats_mode=full[p];[b][p]paletteuse=dither=bayer:bayer_scale=3[out]
'@

& ffmpeg -hide_banner -loglevel error -y `
  -f lavfi -i 'color=c=0x071522:s=948x50:r=15:d=3' `
  -f lavfi -i 'color=c=black@0.0:s=80x50:r=15:d=3' `
  -loop 1 -framerate 15 -i (Join-Path $root 'assets/logo.png') `
  -filter_complex $filter -map '[out]' -loop 0 $outFile
if ($LASTEXITCODE -ne 0) { throw 'GIF rendering failed.' }
Get-Item -LiteralPath $outFile | Select-Object FullName,Length
