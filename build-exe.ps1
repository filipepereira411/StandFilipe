$ErrorActionPreference = 'Stop'

# StandFilipe: compila o servidor C# e embebe o site no executavel.
# Uso: powershell -ExecutionPolicy Bypass -File .\build-exe.ps1

$dir = Split-Path -Parent $MyInvocation.MyCommand.Path

$cscCandidates = @(
  'C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe',
  'C:\Windows\Microsoft.NET\Framework\v4.0.30319\csc.exe'
)
$csc = $cscCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $csc) { throw 'Compilador C# (csc.exe) do .NET Framework nao encontrado.' }

$source = Join-Path $dir 'StandFilipe.cs'
$outputDir = Join-Path $dir 'download'
$output = Join-Path $outputDir 'StandFilipe.exe'
New-Item -ItemType Directory -Force -Path $outputDir | Out-Null

$embedded = @(
  @{ File = 'index.html'; Name = 'sf.index.html' },
  @{ File = 'viatura.html'; Name = 'sf.viatura.html' },
  @{ File = 'login.html'; Name = 'sf.login.html' },
  @{ File = 'conta.html'; Name = 'sf.conta.html' },
  @{ File = 'admin.html'; Name = 'sf.admin.html' },
  @{ File = 'css\estilos.css'; Name = 'sf.estilos.css' },
  @{ File = 'js\comum.js'; Name = 'sf.comum.js' },
  @{ File = 'js\auth.js'; Name = 'sf.auth.js' },
  @{ File = 'js\dados.js'; Name = 'sf.dados.js' },
  @{ File = 'js\inventario.js'; Name = 'sf.inventario.js' },
  @{ File = 'js\app.js'; Name = 'sf.app.js' },
  @{ File = 'js\viatura.js'; Name = 'sf.viatura.js' },
  @{ File = 'js\login.js'; Name = 'sf.login.js' },
  @{ File = 'js\conta.js'; Name = 'sf.conta.js' },
  @{ File = 'js\admin.js'; Name = 'sf.admin.js' },
  @{ File = 'img\favicon.svg'; Name = 'sf.favicon.svg' }
)

$argsList = @(
  '/nologo',
  '/target:exe',
  '/optimize+',
  '/debug-',
  '/reference:System.dll',
  ('/out:' + $output)
)

foreach ($item in $embedded) {
  $full = Join-Path $dir $item.File
  if (-not (Test-Path $full)) { throw ('Ficheiro em falta para embutir: ' + $item.File) }
  $argsList += ('/resource:' + $full + ',' + $item.Name)
}
$argsList += $source

& $csc @argsList
if ($LASTEXITCODE -ne 0) { throw ('Compilacao falhou com codigo ' + $LASTEXITCODE) }

$built = Get-Item $output
Write-Host ('Gerado: ' + $built.FullName + ' (' + $built.Length + ' bytes)')
